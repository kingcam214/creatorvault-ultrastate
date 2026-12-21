import { createHash } from "node:crypto";
import type { Pool, PoolConnection, RowDataPacket } from "mysql2/promise";
import { getDb } from "../db";

/** Owner assertions are bookkeeping, not independently verified consent. */
export class AttestationError extends Error {
  constructor(readonly code: string) { super(`BODY_CINEMA_ATTESTATION_${code}`); }
}
const failure = (code: string): never => { throw new AttestationError(code); };
type DbRow = RowDataPacket & Record<string, any>;
const canonicalAssetId = (value: unknown): value is string =>
  typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

async function rows(db: Pool | PoolConnection, sql: string, params: unknown[] = []): Promise<DbRow[]> {
  const [result] = await db.execute<DbRow[]>(sql, params as any[]);
  return result;
}
async function event(db: PoolConnection, type: string, actor: number | null, creator: number | null, source: string | null, reason: string | null = null): Promise<void> {
  await db.execute("INSERT INTO body_cinema_attestation_events (event_type, actor_id, creator_id, source_asset_id, reason) VALUES (?, ?, ?, ?, ?)", [type, actor, creator, source, reason]);
}
function positiveId(value: unknown): number {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < 1 || n > 2147483647) return failure("INVALID_ID");
  return n;
}
function normalizeTokens(tokens: string[]): string[] {
  if (!Array.isArray(tokens) || tokens.length < 1 || tokens.length > 500) return failure("INVALID_INPUT");
  return tokens.map(token => {
    if (typeof token !== "string") return failure("INVALID_INPUT");
    const value = token.trim().toLowerCase();
    if (!value || value.length > 320 || /[\x00-\x20\x7f]/.test(value)) return failure("INVALID_INPUT");
    if (/^[0-9]+$/.test(value)) return String(positiveId(value));
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(value)) return failure("INVALID_INPUT");
    return value;
  });
}
function digest(ids: number[]): string {
  return createHash("sha256").update(JSON.stringify([...ids].sort((a, b) => a - b))).digest("hex");
}

export class BodyCinemaCreatorAttestationService {
  constructor(private readonly pool: Pool) {}
  private async tx<T>(fn: (connection: PoolConnection) => Promise<T>): Promise<T> {
    const connection = await this.pool.getConnection();
    try {
      // Prevent phantom duplicate email matches while resolving a confirmed batch.
      await connection.query("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE");
      await connection.beginTransaction();
      const result = await fn(connection);
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback().catch(() => undefined);
      throw error;
    } finally { connection.release(); }
  }
  private async assertAdmin(connection: PoolConnection, actorId: number): Promise<void> {
    const result = await rows(connection, "SELECT id, role FROM users WHERE id = ? FOR UPDATE", [positiveId(actorId)]);
    if (result.length !== 1 || !["admin", "king"].includes(result[0].role)) failure("FORBIDDEN");
  }
  private async resolve(connection: PoolConnection, tokens: string[]): Promise<Array<{ id: number; email: string | null }>> {
    const resolved = new Map<number, { id: number; email: string | null }>();
    for (const token of normalizeTokens(tokens)) {
      const byId = /^[0-9]+$/.test(token);
      const matches = await rows(connection,
        `SELECT u.id, u.email,
           (u.role = 'creator' OR EXISTS (SELECT 1 FROM media_assets m WHERE m.user_id = u.id)
            OR EXISTS (SELECT 1 FROM creators c WHERE c.user_id = u.id)) AS is_creator
         FROM users u WHERE ${byId ? "u.id = ?" : "LOWER(u.email) = ?"} LIMIT 2 FOR UPDATE`,
        [byId ? positiveId(token) : token]);
      if (matches.length !== 1 || Number(matches[0].is_creator) !== 1) failure("IDENTITY_NOT_UNIQUE_OR_NOT_CREATOR");
      const id = positiveId(matches[0].id);
      resolved.set(id, { id, email: matches[0].email == null ? null : String(matches[0].email) });
    }
    return [...resolved.values()].sort((a, b) => a.id - b.id);
  }
  /** The count and page are read in one serializable transaction, not a page-length approximation. */
  async listUncovered(actorId: number, offset: number, limit: number) {
    if (!Number.isSafeInteger(offset) || offset < 0 || offset > 10000000 || !Number.isSafeInteger(limit) || limit < 1 || limit > 100) failure("INVALID_PAGE");
    return this.tx(async connection => {
      await this.assertAdmin(connection, actorId);
      const where = `WHERE (u.role = 'creator' OR EXISTS (SELECT 1 FROM media_assets m WHERE m.user_id = u.id) OR EXISTS (SELECT 1 FROM creators c WHERE c.user_id = u.id))
        AND NOT EXISTS (SELECT 1 FROM body_cinema_creator_attestations a WHERE a.creator_id = u.id AND a.status = 'active' AND a.method = 'owner_attested')`;
      const count = await rows(connection, `SELECT COUNT(*) AS total FROM users u ${where}`);
      // mysql2 binds JS numbers as DOUBLE, which MySQL rejects in prepared LIMIT.
      // Both integers were strictly range-checked above; no user text enters SQL.
      const page = await rows(connection, `SELECT u.id, u.email FROM users u ${where} ORDER BY u.id LIMIT ${limit} OFFSET ${offset}`);
      return { total: Number(count[0].total), offset, limit, creators: page.map(r => ({ id: positiveId(r.id), email: r.email == null ? null : String(r.email) })) };
    });
  }
  async preview(actorId: number, tokens: string[]) {
    return this.tx(async connection => {
      await this.assertAdmin(connection, actorId);
      const creators = await this.resolve(connection, tokens);
      return { creators, previewDigest: digest(creators.map(c => c.id)) };
    });
  }
  /** One explicit confirmation covers this resolved set AND authorizes starting covered renders. */
  async grant(actorId: number, tokens: string[], previewDigest: string, confirmed: boolean) {
    if (confirmed !== true || !/^[a-f0-9]{64}$/.test(previewDigest)) failure("CONFIRMATION_REQUIRED");
    return this.tx(async connection => {
      await this.assertAdmin(connection, actorId);
      const creators = await this.resolve(connection, tokens);
      if (digest(creators.map(c => c.id)) !== previewDigest) failure("PREVIEW_CHANGED");
      for (const creator of creators) {
        await connection.execute(`INSERT INTO body_cinema_creator_attestations (creator_id, method, status, updated_by)
          VALUES (?, 'owner_attested', 'active', ?)
          ON DUPLICATE KEY UPDATE method = 'owner_attested', status = 'active', updated_by = VALUES(updated_by), updated_at = CURRENT_TIMESTAMP(3)`, [creator.id, actorId]);
        await event(connection, "grant", actorId, creator.id, null);
      }
      await event(connection, "owner_confirmed_ready", actorId, null, null);
      return { granted: creators.length };
    });
  }
  async revoke(actorId: number, creatorId: number) {
    return this.tx(async connection => {
      await this.assertAdmin(connection, actorId);
      creatorId = positiveId(creatorId);
      const current = await rows(connection, "SELECT creator_id, status FROM body_cinema_creator_attestations WHERE creator_id = ? FOR UPDATE", [creatorId]);
      if (current.length !== 1 || current[0].status !== "active") failure("NOT_ACTIVE");
      await connection.execute("UPDATE body_cinema_creator_attestations SET status = 'revoked', updated_by = ?, updated_at = CURRENT_TIMESTAMP(3) WHERE creator_id = ?", [actorId, creatorId]);
      await event(connection, "revoke", actorId, creatorId, null);
      return { revoked: true };
    });
  }
  async assertRenderAllowed(sourceId: string): Promise<void> {
    // Keep even an invalid identifier out of the audit. Never log URLs, paths, media or DB errors.
    const safeSource = canonicalAssetId(sourceId) ? sourceId : null;
    let reason: string;
    try {
      reason = await this.tx(async connection => {
        const sources = safeSource ? await rows(connection,
          `SELECT m.user_id, a.status, a.method FROM media_assets m
           LEFT JOIN body_cinema_creator_attestations a ON a.creator_id = m.user_id
           WHERE BINARY m.id = BINARY ? FOR UPDATE`, [safeSource]) : [];
        const creatorId = sources.length === 1 && Number.isSafeInteger(Number(sources[0].user_id)) ? Number(sources[0].user_id) : null;
        const ready = await rows(connection, "SELECT id FROM body_cinema_attestation_events WHERE event_type = 'owner_confirmed_ready' LIMIT 1 FOR UPDATE");
        const result = !safeSource ? "invalid_source" : sources.length !== 1 || !creatorId ? "unknown_source" : !ready.length ? "owner_confirmation_required" : sources[0].status !== "active" || sources[0].method !== "owner_attested" ? "not_active" : "allowed";
        await event(connection, result === "allowed" ? "check_allow" : "check_deny", null, creatorId, safeSource, result);
        return result;
      });
    } catch { return failure("CHECK_UNAVAILABLE"); }
    if (reason !== "allowed") failure("RENDER_DENIED");
  }
}

async function productionPool(): Promise<Pool> {
  const database = await getDb() as unknown as { $client?: { promise?: () => Pool }; client?: { promise?: () => Pool } };
  const client = database.$client ?? database.client;
  if (!client?.promise) return failure("DATABASE_UNAVAILABLE");
  return client.promise();
}
export async function getBodyCinemaCreatorAttestationService(): Promise<BodyCinemaCreatorAttestationService> {
  return new BodyCinemaCreatorAttestationService(await productionPool());
}
/** Authoritative, uncached lookup by canonical media_assets.id; no source hash involved. */
export async function assertRenderAllowed(sourceId: string): Promise<void> {
  try { await (await getBodyCinemaCreatorAttestationService()).assertRenderAllowed(sourceId); }
  catch (error) { if (error instanceof AttestationError) throw error; return failure("CHECK_UNAVAILABLE"); }
}

/** Legacy URL inputs must resolve to exactly one owned canonical media_assets row. */
export async function resolveOwnedRenderSource(creatorId: number, sourceUrl: string): Promise<string> {
  try {
    const pool = await productionPool();
    const found = await rows(pool, "SELECT id FROM media_assets WHERE user_id = ? AND BINARY public_url = BINARY ? AND status = 'ready' LIMIT 2", [positiveId(creatorId), sourceUrl]);
    if (found.length !== 1 || !canonicalAssetId(found[0].id)) return failure("SOURCE_UNAVAILABLE");
    return found[0].id;
  } catch (error) {
    if (error instanceof AttestationError) throw error;
    return failure("SOURCE_UNAVAILABLE");
  }
}
