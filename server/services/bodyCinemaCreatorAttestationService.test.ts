import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Pool } from "mysql2/promise";

const holder = vi.hoisted(() => ({ pool: null as any }));
vi.mock("../db", () => ({ getDb: async () => ({ $client: { promise: () => holder.pool } }) }));
import { assertRenderAllowed, resolveOwnedRenderSource, BodyCinemaCreatorAttestationService } from "./bodyCinemaCreatorAttestationService";

type User = { id: number; email: string | null; role: string; creator: boolean };
type State = { users: User[]; assets: Record<string, number>; attest: Record<string, { status: string; method: string; by: number }>; events: Array<{ type: string; actor: number | null; creator: number | null; source: string | null; reason: string | null }> };
const OLD = "6c2a8d26-cc24-4466-9a72-3e6cd2707b20";
const FUTURE = "c629eaf2-b57e-4b7d-ad16-7636d7b28750";
const MEDIA_ONLY = "de469956-4694-4a9c-83b8-d6384b372d91";
class FakePool {
  state: State = { users: [{ id: 1, email: "owner@test.invalid", role: "king", creator: false }, { id: 2, email: "alpha@test.invalid", role: "user", creator: true }, { id: 3, email: "beta@test.invalid", role: "user", creator: false }, { id: 4, email: "unused@test.invalid", role: "user", creator: false }, { id: 5, email: "future@test.invalid", role: "creator", creator: false }], assets: { [OLD]: 2, [MEDIA_ONLY]: 3 }, attest: {}, events: [] };
  broken = "";
  connects = 0;
  async getConnection() {
    this.connects++;
    const owner = this;
    let before: State;
    return {
      async query(sql: string) { if (!sql.includes("SERIALIZABLE")) throw Error("unexpected isolation"); return [[], []]; },
      async beginTransaction() { before = structuredClone(owner.state); },
      async commit() { if (owner.broken === "commit") throw Error("secret database info"); },
      async rollback() { if (before!) owner.state = before; },
      release() {},
      async execute(sql: string, p: any[] = []) {
        if (owner.broken === "read") throw Error("secret database info");
        const s = owner.state;
        if (sql.startsWith("SELECT id, role FROM users")) return [s.users.filter(u => u.id === p[0]), []];
        if (sql.includes("AS is_creator")) {
          if (!sql.includes("u.role = 'creator'")) throw Error("role-only creator omitted from resolution SQL");
          const matches = s.users.filter(u => sql.includes("u.id = ?") ? u.id === p[0] : u.email?.toLowerCase() === p[0]).slice(0, 2);
          return [matches.map(u => ({ ...u, is_creator: Number(u.role === "creator" || u.creator || Object.values(s.assets).includes(u.id)) })), []];
        }
        if (sql.startsWith("SELECT COUNT(*) AS total FROM users")) {
          if (!sql.includes("u.role = 'creator'")) throw Error("role-only creator omitted from listing SQL");
          const covered = (u: User) => s.attest[u.id]?.status === "active" && s.attest[u.id]?.method === "owner_attested";
          return [[{ total: s.users.filter(u => (u.role === "creator" || u.creator || Object.values(s.assets).includes(u.id)) && !covered(u)).length }], []];
        }
        if (sql.startsWith("SELECT u.id, u.email FROM users")) {
          if (!sql.includes("u.role = 'creator'")) throw Error("role-only creator omitted from listing SQL");
          const uncovered = s.users.filter(u => (u.role === "creator" || u.creator || Object.values(s.assets).includes(u.id)) && !(s.attest[u.id]?.status === "active" && s.attest[u.id]?.method === "owner_attested"));
          const page = sql.match(/LIMIT (\d+) OFFSET (\d+)$/);
          if (!page || p.length) throw Error("invalid pagination SQL");
          const limit = Number(page[1]), offset = Number(page[2]);
          return [uncovered.sort((a, b) => a.id - b.id).slice(offset, offset + limit), []];
        }
        if (sql.includes("SELECT m.user_id, a.status, a.method")) {
          if (!sql.includes("WHERE BINARY m.id = BINARY ?")) throw Error("source UUID comparison is not exact");
          const id = s.assets[p[0]]; return [id ? [{ user_id: id, ...s.attest[id] }] : [], []];
        }
        if (sql.startsWith("SELECT id FROM body_cinema_attestation_events")) return [s.events.some(e => e.type === "owner_confirmed_ready") ? [{ id: 1 }] : [], []];
        if (sql.startsWith("SELECT creator_id, status FROM body_cinema_creator_attestations")) return [s.attest[p[0]] ? [{ creator_id: p[0], status: s.attest[p[0]].status }] : [], []];
        if (sql.startsWith("INSERT INTO body_cinema_creator_attestations")) { s.attest[p[0]] = { method: "owner_attested", status: "active", by: p[1] }; return [{}, []]; }
        if (sql.startsWith("UPDATE body_cinema_creator_attestations")) { s.attest[p[1]].status = "revoked"; s.attest[p[1]].by = p[0]; return [{}, []]; }
        if (sql.startsWith("INSERT INTO body_cinema_attestation_events")) {
          if (owner.broken === "audit") throw Error("secret database info");
          s.events.push({ type: p[0], actor: p[1], creator: p[2], source: p[3], reason: p[4] }); return [{}, []];
        }
        throw Error(`Unexpected SQL in synthetic test: ${sql}`);
      },
    };
  }
}
let db: FakePool;
let service: BodyCinemaCreatorAttestationService;
beforeEach(() => { db = new FakePool(); holder.pool = db; service = new BodyCinemaCreatorAttestationService(db as unknown as Pool); });

describe("creator-level owner-attested bookkeeping", () => {
  it("lists profile-only, media-only and role-only creators with an honest total and pages", async () => {
    expect(await service.listUncovered(1, 0, 1)).toMatchObject({ total: 3, creators: [{ id: 2 }] });
    expect(await service.listUncovered(1, 1, 2)).toMatchObject({ total: 3, creators: [{ id: 3 }, { id: 5 }] });
    await expect(service.listUncovered(4, 0, 10)).rejects.toThrow("FORBIDDEN");
  });
  it("denies before owner confirmation and audits outcomes without source bytes or hash", async () => {
    db.state.attest[2] = { status: "active", method: "owner_attested", by: 1 };
    await expect(assertRenderAllowed(OLD)).rejects.toThrow("RENDER_DENIED");
    expect(db.state.events.at(-1)).toMatchObject({ type: "check_deny", creator: 2, source: OLD, reason: "owner_confirmation_required" });
    await expect(assertRenderAllowed(FUTURE)).rejects.toThrow("RENDER_DENIED");
    expect(db.state.events.at(-1)?.reason).toBe("unknown_source");
  });
  it("confirms and grants existing creators, covers past and future sources, and honors revocation on the next fresh check", async () => {
    const preview = await service.preview(1, ["Alpha@Test.invalid", "2"]);
    expect(preview.creators.map(c => c.id)).toEqual([2]);
    await service.grant(1, ["2"], preview.previewDigest, true);
    await expect(assertRenderAllowed(OLD)).resolves.toBeUndefined();
    db.state.assets[FUTURE] = 2;
    await expect(assertRenderAllowed(FUTURE)).resolves.toBeUndefined();
    await service.revoke(1, 2);
    await expect(assertRenderAllowed(OLD)).rejects.toThrow("RENDER_DENIED");
    expect(db.state.events.map(e => e.type)).toEqual(["grant", "owner_confirmed_ready", "check_allow", "check_allow", "revoke", "check_deny"]);
    expect(db.state.events[0]).toMatchObject({ actor: 1, creator: 2 });
  });
  it("grants a role-only creator before the first upload and covers later footage", async () => {
    const p = await service.preview(1, ["FUTURE@test.invalid", "5"]);
    expect(p.creators).toEqual([{ id: 5, email: "future@test.invalid" }]);
    await service.grant(1, ["5"], p.previewDigest, true);
    expect((await service.listUncovered(1, 0, 10)).creators.map(c => c.id)).toEqual([2, 3]);
    db.state.assets[FUTURE] = 5;
    await expect(assertRenderAllowed(FUTURE)).resolves.toBeUndefined();
    await service.revoke(1, 5);
    await expect(assertRenderAllowed(FUTURE)).rejects.toThrow("RENDER_DENIED");
  });
  it("rejects ambiguous emails, ordinary users, invalid creators, changed previews and absent confirmation", async () => {
    db.state.users.push({ id: 6, email: "alpha@test.invalid", role: "user", creator: true });
    await expect(service.preview(1, ["alpha@test.invalid"])).rejects.toThrow("IDENTITY_NOT_UNIQUE");
    await expect(service.preview(4, ["2"])).rejects.toThrow("FORBIDDEN");
    await expect(service.preview(1, ["4"])).rejects.toThrow("NOT_CREATOR");
    const p = await service.preview(1, ["2"]);
    await expect(service.grant(1, ["3"], p.previewDigest, true)).rejects.toThrow("PREVIEW_CHANGED");
    await expect(service.grant(1, ["2"], p.previewDigest, false)).rejects.toThrow("CONFIRMATION_REQUIRED");
    expect(db.state.events).toHaveLength(0);
  });
  it("fails closed and rolls back grants, revocations, and checks if audit persistence fails", async () => {
    const p = await service.preview(1, ["2"]);
    db.broken = "audit";
    await expect(service.grant(1, ["2"], p.previewDigest, true)).rejects.toThrow();
    expect(db.state.attest[2]).toBeUndefined();
    db.broken = ""; await service.grant(1, ["2"], p.previewDigest, true);
    db.broken = "audit";
    await expect(service.revoke(1, 2)).rejects.toThrow();
    expect(db.state.attest[2].status).toBe("active");
    await expect(assertRenderAllowed(OLD)).rejects.toThrow("CHECK_UNAVAILABLE");
    db.broken = "read";
    await expect(assertRenderAllowed(OLD)).rejects.toThrow("CHECK_UNAVAILABLE");
    db.broken = "commit";
    await expect(assertRenderAllowed(OLD)).rejects.toThrow("CHECK_UNAVAILABLE");
  });
  it("does not accept other methods, missing rows, or malformed source IDs", async () => {
    db.state.events.push({ type: "owner_confirmed_ready", actor: 1, creator: null, source: null, reason: null });
    db.state.attest[2] = { status: "active", method: "other", by: 1 };
    await expect(assertRenderAllowed(OLD)).rejects.toThrow("RENDER_DENIED");
    await expect(assertRenderAllowed(MEDIA_ONLY)).rejects.toThrow("RENDER_DENIED");
    await expect(assertRenderAllowed("secret\npath")).rejects.toThrow("RENDER_DENIED");
    expect(db.state.events.at(-1)).toMatchObject({ type: "check_deny", source: null, reason: "invalid_source" });
  });
  it("resolves exactly one ready owned URL to its string UUID without numeric conversion", async () => {
    const execute = vi.fn().mockResolvedValueOnce([[{ id: OLD }], []]).mockResolvedValueOnce([[{ id: OLD }, { id: FUTURE }], []]).mockResolvedValueOnce([[{ id: "123" }], []]);
    holder.pool = { execute };
    const url = "https://example.invalid/source.mp4";
    await expect(resolveOwnedRenderSource(2, url)).resolves.toBe(OLD);
    expect(execute.mock.calls[0][0]).toContain("BINARY public_url = BINARY ? AND status = 'ready'");
    expect(execute.mock.calls[0][1]).toEqual([2, url]);
    await expect(resolveOwnedRenderSource(2, url)).rejects.toThrow("SOURCE_UNAVAILABLE");
    await expect(resolveOwnedRenderSource(2, url)).rejects.toThrow("SOURCE_UNAVAILABLE");
  });
});
