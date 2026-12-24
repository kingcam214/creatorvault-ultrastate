import { createHash, randomUUID } from "node:crypto";
import type { Pool, PoolConnection, RowDataPacket } from "mysql2/promise";
import { getDb } from "../db";

// Owner statements are bookkeeping, not independent verification of consent.
const STATE_PREFIX = "body_cinema_attestation:creator:";
const EVENT_PREFIX = "body_cinema_attestation_event:";
const CONFIRM = "I CONFIRM OWNER ATTESTATIONS";
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
type Row = RowDataPacket & Record<string, any>;
type Executor = Pool | PoolConnection;
type Snapshot = { id: number; email: string | null; previous: string | null };
type State = { status: "active" | "revoked"; method: "owner_attested"; by: number; at: string; note: string };

export class AttestationError extends Error {
  constructor(readonly code: string) { super(`BODY_CINEMA_ATTESTATION_${code}`); }
}
const fail = (code: string): never => { throw new AttestationError(code); };
function positiveId(v: unknown): number {
  const n = Number(v);
  if (!Number.isSafeInteger(n) || n <= 0 || n > 2147483647) return fail("INVALID_ID");
  return n;
}
function sourceId(v: unknown): v is string { return typeof v === "string" && idPattern.test(v); }
const stateKey = (creatorId: number) => `${STATE_PREFIX}${positiveId(creatorId)}`;
async function query(db: Executor, sql: string, params: unknown[] = []): Promise<Row[]> {
  const [rows] = await db.execute<Row[]>(sql, params as any[]); return rows;
}
function parseState(value: unknown): State | null {
  if (typeof value !== "string") return null;
  try {
    const s = JSON.parse(value);
    if (!s || (s.status !== "active" && s.status !== "revoked") || s.method !== "owner_attested" || !Number.isSafeInteger(s.by) || s.by < 1 || typeof s.at !== "string" || !Number.isFinite(Date.parse(s.at)) || typeof s.note !== "string") return null;
    return s as State;
  } catch { return null; }
}
async function audit(db: Executor, type: string, actor: number | null, creator: number | null, source: string | null, reason: string): Promise<void> {
  const at = new Date();
  const key = `${EVENT_PREFIX}${at.getTime()}:${randomUUID()}`;
  const value = JSON.stringify({ type, actor, creator, sourceAssetId: source, reason, at: at.toISOString() });
  await db.execute("INSERT INTO platform_settings (setting_key, setting_value, updated_by) VALUES (?, ?, ?)", [key, value, actor]);
}
async function admin(db: Executor, actor: number): Promise<void> {
  const rows = await query(db, "SELECT id, role FROM users WHERE id = ? LIMIT 1", [positiveId(actor)]);
  if (rows.length !== 1 || !["admin", "king"].includes(rows[0].role)) fail("FORBIDDEN");
}
function normalize(tokens: string[]): string[] {
  if (!Array.isArray(tokens) || !tokens.length || tokens.length > 500) return fail("INVALID_INPUT");
  return tokens.map(token => {
    if (typeof token !== "string") return fail("INVALID_INPUT");
    const v = token.trim().toLowerCase();
    if (!v || v.length > 320 || /[\x00-\x20\x7f]/.test(v)) return fail("INVALID_INPUT");
    if (/^\d+$/.test(v)) return String(positiveId(v));
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(v)) return fail("INVALID_INPUT");
    return v;
  });
}
function digest(items: Snapshot[]): string {
  return createHash("sha256").update(JSON.stringify(items.map(({ id, previous }) => [id, previous]))).digest("hex");
}

export class BodyCinemaCreatorAttestationService {
  constructor(private readonly pool: Pool) {}
  private async transaction<T>(f: (db: PoolConnection) => Promise<T>, retryDeadlock = false): Promise<T> {
    for (let attempt = 0; ; attempt++) {
      const conn = await this.pool.getConnection();
      try { await conn.query("SET TRANSACTION ISOLATION LEVEL READ COMMITTED"); await conn.beginTransaction(); const value = await f(conn); await conn.commit(); return value; }
      catch (e) {
        await conn.rollback().catch(() => undefined);
        if (!retryDeadlock || (e as { code?: string })?.code !== "ER_LOCK_DEADLOCK" || attempt >= 4) throw e;
      } finally { conn.release(); }
    }
  }
  private async resolve(db: Executor, tokens: string[]): Promise<Snapshot[]> {
    const resolved = new Map<number, Snapshot>();
    for (const token of normalize(tokens)) {
      const byId = /^\d+$/.test(token);
      const found = await query(db, `SELECT u.id, u.email,
        (u.role = 'creator' OR EXISTS (SELECT 1 FROM media_assets m WHERE m.user_id = u.id)
         OR EXISTS (SELECT 1 FROM creators c WHERE c.user_id = u.id)) AS is_creator,
        s.setting_value FROM users u LEFT JOIN platform_settings s ON s.setting_key = CONCAT('${STATE_PREFIX}',u.id)
        WHERE ${byId ? "u.id = ?" : "LOWER(u.email) = ?"} LIMIT 2`, [byId ? positiveId(token) : token]);
      if (found.length !== 1 || Number(found[0].is_creator) !== 1) fail("IDENTITY_NOT_UNIQUE_OR_NOT_CREATOR");
      const id = positiveId(found[0].id);
      resolved.set(id, { id, email: found[0].email == null ? null : String(found[0].email), previous: found[0].setting_value == null ? null : String(found[0].setting_value) });
    }
    return [...resolved.values()].sort((a, b) => a.id - b.id);
  }
  async preview(actor: number, tokens: string[]) {
    await admin(this.pool, actor);
    const items = await this.resolve(this.pool, tokens);
    return { creators: items.map(({ id, email }) => ({ id, email })), previewDigest: digest(items) };
  }
  async listUncovered(actor: number, offset = 0, limit = 100) {
    await admin(this.pool, actor);
    if (!Number.isSafeInteger(offset) || offset < 0 || offset > 10_000_000 || !Number.isSafeInteger(limit) || limit < 1 || limit > 100) fail("INVALID_PAGE");
    let lastId = 0, total = 0;
    const creators: Array<{ id: number; email: string | null }> = [];
    while (true) {
      const page = await query(this.pool, `SELECT u.id,u.email,s.setting_value FROM users u
        LEFT JOIN platform_settings s ON s.setting_key = CONCAT('${STATE_PREFIX}',u.id)
        WHERE u.id > ? AND (u.role = 'creator' OR EXISTS (SELECT 1 FROM media_assets m WHERE m.user_id = u.id)
          OR EXISTS (SELECT 1 FROM creators c WHERE c.user_id = u.id)) ORDER BY u.id LIMIT 1000`, [lastId]);
      for (const row of page) {
        lastId = positiveId(row.id);
        if (parseState(row.setting_value)?.status === "active") continue;
        if (total >= offset && creators.length < limit) creators.push({ id: lastId, email: row.email == null ? null : String(row.email) });
        total++;
      }
      if (page.length < 1000) break;
    }
    return { total, offset, limit, creators };
  }
  async grant(actor: number, tokens: string[], previewDigest: string, confirmation: string, ownerChatInstructionAt?: string) {
    if (confirmation !== CONFIRM || !/^[a-f0-9]{64}$/.test(previewDigest)) fail("CONFIRMATION_REQUIRED");
    if (ownerChatInstructionAt !== undefined) {
      const timestamp = new Date(ownerChatInstructionAt);
      if (!Number.isFinite(timestamp.getTime()) || timestamp.toISOString() !== ownerChatInstructionAt) fail("INVALID_INSTRUCTION_TIME");
    }
    return this.transaction(async conn => {
      await admin(conn, actor);
      const items = await this.resolve(conn, tokens);
      if (digest(items) !== previewDigest) fail("PREVIEW_CHANGED");
      const batch = randomUUID();
      for (const item of items) {
        const note = ownerChatInstructionAt ? `owner chat instruction ${ownerChatInstructionAt}` : `batch:${batch}`;
        const value: State = { status: "active", method: "owner_attested", by: actor, at: new Date().toISOString(), note };
        // Compare the preview snapshot under the unique key's write lock. If a
        // revocation won the race, a stale confirmation cannot reactivate it.
        const serialized = JSON.stringify(value);
        await conn.execute(`INSERT INTO platform_settings (setting_key, setting_value, updated_by) VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE updated_by=IF(BINARY setting_value <=> BINARY ?, VALUES(updated_by), updated_by),
          setting_value=IF(BINARY setting_value <=> BINARY ?, VALUES(setting_value), setting_value)`,
          [stateKey(item.id), serialized, actor, item.previous, item.previous]);
        const written = await query(conn, "SELECT setting_value FROM platform_settings WHERE setting_key = ?", [stateKey(item.id)]);
        if (written.length !== 1 || written[0].setting_value !== serialized) fail("PREVIEW_CHANGED");
        await audit(conn, "grant", actor, item.id, null, "owner_attested");
      }
      return { granted: items.length };
    }, true);
  }
  async revoke(actor: number, creator: number, ownerInstructionNote?: string) {
    creator = positiveId(creator);
    if (ownerInstructionNote !== undefined && ownerInstructionNote !== "owner instruction: test or unidentified account") fail("INVALID_INSTRUCTION_NOTE");
    return this.transaction(async conn => {
      await admin(conn, actor);
      const found = await query(conn, "SELECT id FROM users WHERE id = ? LIMIT 1", [creator]);
      if (found.length !== 1) fail("UNKNOWN_CREATOR");
      const value: State = { status: "revoked", method: "owner_attested", by: actor, at: new Date().toISOString(), note: ownerInstructionNote ?? `revoke:${randomUUID()}` };
      await conn.execute(`INSERT INTO platform_settings (setting_key, setting_value, updated_by) VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value), updated_by = VALUES(updated_by)`, [stateKey(creator), JSON.stringify(value), actor]);
      await audit(conn, "revoke", actor, creator, null, "owner_revoked");
      return { revoked: true };
    }, true);
  }
  async assertRenderAllowed(id: string): Promise<void> {
    const safeId = sourceId(id) ? id : null;
    let creator: number | null = null;
    let reason: string;
    try {
      reason = await this.transaction(async conn => {
        let outcome = "invalid_source";
        if (safeId) {
          // One plain, non-locking lookup, under READ COMMITTED; never cached.
          const rows = await query(conn, `SELECT m.user_id, s.setting_value FROM media_assets m
            LEFT JOIN platform_settings s ON s.setting_key = CONCAT('${STATE_PREFIX}', m.user_id)
            WHERE BINARY m.id = BINARY ? LIMIT 2`, [safeId]);
          if (rows.length !== 1) outcome = "unknown_source";
          else {
            creator = positiveId(rows[0].user_id);
            outcome = parseState(rows[0].setting_value)?.status === "active" ? "allowed" : "not_active";
          }
        }
        await audit(conn, outcome === "allowed" ? "check_allow" : "check_deny", null, creator, safeId, outcome);
        return outcome;
      });
    } catch {
      // A database outage can make even denial auditing impossible; never allow
      // the render, never log raw errors, and attempt a separate denial record.
      try { await audit(this.pool, "check_deny", null, creator, safeId, "check_unavailable"); } catch { /* fail closed */ }
      return fail("CHECK_UNAVAILABLE");
    }
    if (reason !== "allowed") fail("RENDER_DENIED");
  }
}

async function productionPool(): Promise<Pool> {
  const database = await getDb() as unknown as { $client?: { promise?: () => Pool }; client?: { promise?: () => Pool } };
  const client = database.$client ?? database.client;
  if (!client?.promise) return fail("DATABASE_UNAVAILABLE");
  return client.promise();
}
export async function getBodyCinemaCreatorAttestationService(): Promise<BodyCinemaCreatorAttestationService> {
  return new BodyCinemaCreatorAttestationService(await productionPool());
}
export async function assertRenderAllowed(id: string): Promise<void> {
  try { await (await getBodyCinemaCreatorAttestationService()).assertRenderAllowed(id); }
  catch (error) { if (error instanceof AttestationError) throw error; return fail("CHECK_UNAVAILABLE"); }
}
// Record an invalid-source denial when no trusted asset ID can be resolved.
// An unavailable database can prevent even this best-effort audit; deny anyway.
export async function auditDeniedRenderAttempt(): Promise<void> {
  try { await assertRenderAllowed(""); } catch { /* denial is expected */ }
}
export async function resolveOwnedRenderSource(creator: number, url: string): Promise<string> {
  try {
    const rows = await query(await productionPool(), "SELECT id FROM media_assets WHERE user_id = ? AND BINARY public_url = BINARY ? AND status = 'ready' LIMIT 2", [positiveId(creator), url]);
    if (rows.length !== 1 || !sourceId(rows[0].id)) return fail("SOURCE_UNAVAILABLE");
    return rows[0].id;
  } catch {
    await auditDeniedRenderAttempt();
    return fail("SOURCE_UNAVAILABLE");
  }
}
