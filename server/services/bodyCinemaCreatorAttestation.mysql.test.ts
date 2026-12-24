import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createPool, createConnection, type Pool } from "mysql2/promise";
import { realpath } from "node:fs/promises";
import { BodyCinemaCreatorAttestationService, resolveOwnedRenderSource } from "./bodyCinemaCreatorAttestationService";

const database = vi.hoisted(() => ({ getDb: vi.fn() }));
vi.mock("../db", () => ({ getDb: database.getDb }));

const socket = process.env.CV_BODY_ATTEST_TEST_SOCKET || "";
const fixture = /^\/tmp\/cv-bodyattest-test-[A-Za-z0-9]+\/mysql\.sock$/.test(socket);
const source = "00000000-0000-4000-8000-000000000123";
let pool: Pool, service: BodyCinemaCreatorAttestationService;
const confirm = "I CONFIRM OWNER ATTESTATIONS";

describe.skipIf(!fixture)("Body Cinema attestation: isolated synthetic MySQL 8", () => {
  beforeAll(async () => {
    const root = await createConnection({ user: "root", socketPath: socket });
    const [status] = await root.query<any[]>("SELECT VERSION() AS v, @@skip_networking AS isolated, @@datadir AS datadir");
    expect(String(status[0].v)).toMatch(/^8\.0\./);
    expect(Number(status[0].isolated)).toBe(1);
    expect(await realpath(status[0].datadir)).toBe(`${socket.slice(0, -"mysql.sock".length)}data`.replace(/\/$/, ""));
    await root.query("CREATE DATABASE cv_body_attest_synthetic_test");
    await root.end();
    pool = createPool({ user: "root", socketPath: socket, database: "cv_body_attest_synthetic_test", connectionLimit: 10 });
    await pool.query("CREATE TABLE users (id INT PRIMARY KEY, email VARCHAR(320), role VARCHAR(16) NOT NULL) ENGINE=InnoDB");
    await pool.query("CREATE TABLE creators (id VARCHAR(36) PRIMARY KEY, user_id INT) ENGINE=InnoDB");
    await pool.query("CREATE TABLE media_assets (id VARCHAR(191) PRIMARY KEY, user_id INT NOT NULL, public_url TEXT, status VARCHAR(32)) ENGINE=InnoDB");
    await pool.query("CREATE TABLE platform_settings (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, setting_key VARCHAR(255) NOT NULL UNIQUE, setting_value TEXT, updated_by INT, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) ENGINE=InnoDB");
    await pool.query("INSERT INTO users VALUES (1,'owner@invalid.test','admin'),(2,'creator@invalid.test','creator'),(3,'duplicate@invalid.test','creator'),(4,'duplicate@invalid.test','creator'),(5,'ordinary@invalid.test','user')");
    await pool.execute("INSERT INTO media_assets VALUES (?,2,'https://synthetic.invalid/x','ready')", [source]);
    service = new BodyCinemaCreatorAttestationService(pool);
    database.getDb.mockResolvedValue({ $client: { promise: () => pool } });
  }, 30000);
  afterAll(async () => { if (pool) await pool.end(); });
  it("denies and records missing coverage; only admins can preview; ambiguous emails fail", async () => {
    await expect(service.assertRenderAllowed(source)).rejects.toThrow("RENDER_DENIED");
    await expect(service.preview(5, ["2"])).rejects.toThrow("FORBIDDEN");
    await expect(service.preview(1, ["duplicate@invalid.test"])).rejects.toThrow("IDENTITY_NOT_UNIQUE_OR_NOT_CREATOR");
    expect((await service.listUncovered(1)).creators.map(x => x.id)).toEqual([2,3,4]);
  });
  it("requires typed confirmation, grants all sources for the creator, and audits revocation", async () => {
    const preview = await service.preview(1, ["creator@invalid.test", "2"]);
    expect(preview.creators).toHaveLength(1);
    await expect(service.grant(1, ["2"], preview.previewDigest, "yes")).rejects.toThrow("CONFIRMATION_REQUIRED");
    await expect(service.grant(1, ["2"], preview.previewDigest, confirm)).resolves.toEqual({ granted: 1 });
    await expect(service.assertRenderAllowed(source)).resolves.toBeUndefined();
    const second = "00000000-0000-4000-8000-000000000124";
    await pool.execute("INSERT INTO media_assets VALUES (?,2,'https://synthetic.invalid/y','ready')", [second]);
    await expect(service.assertRenderAllowed(second)).resolves.toBeUndefined();
    await service.revoke(1, 2);
    await expect(service.assertRenderAllowed(source)).rejects.toThrow("RENDER_DENIED");
    const [rows] = await pool.query<any[]>("SELECT setting_key,setting_value FROM platform_settings ORDER BY id");
    const events = rows.filter(r => r.setting_key.startsWith("body_cinema_attestation_event:"));
    expect(events.map(r => JSON.parse(r.setting_value).type)).toEqual(expect.arrayContaining(["grant", "revoke", "check_allow", "check_deny"]));
    expect(events.every(r => /^body_cinema_attestation_event:\d+:[a-f0-9-]{36}$/.test(r.setting_key))).toBe(true);
    expect(JSON.stringify(events)).not.toMatch(/https?:|\/root\/|synthetic\.invalid/);
  });
  it("rejects an unowned source and records a sanitized denial", async () => {
    await expect(resolveOwnedRenderSource(2, "https://synthetic.invalid/x")).resolves.toBe(source);
    await expect(resolveOwnedRenderSource(3, "https://synthetic.invalid/x")).rejects.toThrow("SOURCE_UNAVAILABLE");
    const [rows] = await pool.query<any[]>("SELECT setting_value FROM platform_settings WHERE setting_key LIKE 'body_cinema_attestation_event:%' ORDER BY id DESC LIMIT 1");
    expect(JSON.parse(rows[0].setting_value)).toMatchObject({ type: "check_deny", reason: "invalid_source" });
    expect(rows[0].setting_value).not.toContain("synthetic.invalid");
  });
  it("lets a concurrent revoke win over every grant based on a prior preview", async () => {
    for (let n = 0; n < 20; n++) {
      const preview = await service.preview(1, ["2"]);
      const [grant, revoke] = await Promise.allSettled([
        service.grant(1, ["2"], preview.previewDigest, confirm), service.revoke(1, 2),
      ]);
      expect(revoke.status).toBe("fulfilled");
      if (grant.status === "rejected") expect(String(grant.reason)).toContain("PREVIEW_CHANGED");
      const [state] = await pool.query<any[]>("SELECT setting_value FROM platform_settings WHERE setting_key='body_cinema_attestation:creator:2'");
      expect(JSON.parse(state[0].setting_value).status).toBe("revoked");
    }
  }, 30000);
  it("rejects a stale grant after revocation and also ends revoked when grant commits first", async () => {
    let preview = await service.preview(1, ["2"]);
    await service.revoke(1, 2);
    await expect(service.grant(1, ["2"], preview.previewDigest, confirm)).rejects.toThrow("PREVIEW_CHANGED");
    preview = await service.preview(1, ["2"]);
    await service.grant(1, ["2"], preview.previewDigest, confirm);
    await service.revoke(1, 2);
    await expect(service.assertRenderAllowed(source)).rejects.toThrow("RENDER_DENIED");
  });
  it("lets revoke win when both operations race to create a missing row", async () => {
    const preview = await service.preview(1, ["3"]);
    const [grant, revoke] = await Promise.allSettled([
      service.grant(1, ["3"], preview.previewDigest, confirm), service.revoke(1, 3),
    ]);
    expect(revoke.status).toBe("fulfilled");
    if (grant.status === "rejected") expect(String(grant.reason)).toContain("PREVIEW_CHANGED");
    const [rows] = await pool.query<any[]>("SELECT setting_value FROM platform_settings WHERE setting_key='body_cinema_attestation:creator:3'");
    expect(JSON.parse(rows[0].setting_value).status).toBe("revoked");
  });
  it("appends distinct events for changes within the same millisecond", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z"));
    try {
      await service.revoke(1, 2);
      await service.revoke(1, 2);
      const [rows] = await pool.query<any[]>("SELECT setting_key FROM platform_settings WHERE setting_key LIKE 'body_cinema_attestation_event:1767225600000:%'");
      expect(rows).toHaveLength(2);
      expect(new Set(rows.map(row => row.setting_key)).size).toBe(2);
    } finally { vi.useRealTimers(); }
  });
  it("denies and makes a sanitized audit attempt on source-read errors, and denies if audit writes fail", async () => {
    const failPool = (failAudit: boolean) => new Proxy(pool, {
      get(target, property) {
        if (property === "getConnection") return async () => {
          const connection = await target.getConnection();
          return new Proxy(connection, { get(conn, key) {
            if (key === "execute") return async (statement: string, ...args: any[]) => {
              if ((!failAudit && statement.includes("SELECT m.user_id")) || (failAudit && statement.includes("INSERT INTO platform_settings"))) throw new Error("SECRET_DATABASE_DETAIL");
              return (conn.execute as any).call(conn, statement, ...args);
            };
            const value = (conn as any)[key]; return typeof value === "function" ? value.bind(conn) : value;
          } });
        };
        if (property === "execute" && failAudit) return async () => { throw new Error("SECRET_DATABASE_DETAIL"); };
        const value = (target as any)[property]; return typeof value === "function" ? value.bind(target) : value;
      },
    }) as Pool;
    await expect(new BodyCinemaCreatorAttestationService(failPool(false)).assertRenderAllowed(source)).rejects.toThrow("CHECK_UNAVAILABLE");
    const [events] = await pool.query<any[]>("SELECT setting_value FROM platform_settings WHERE setting_key LIKE 'body_cinema_attestation_event:%' ORDER BY id DESC LIMIT 1");
    expect(JSON.parse(events[0].setting_value).reason).toBe("check_unavailable");
    expect(events[0].setting_value).not.toContain("SECRET_DATABASE_DETAIL");
    const preview = await service.preview(1, ["2"]);
    await service.grant(1, ["2"], preview.previewDigest, confirm);
    await expect(service.assertRenderAllowed(source)).resolves.toBeUndefined();
    await expect(new BodyCinemaCreatorAttestationService(failPool(true)).assertRenderAllowed(source)).rejects.toThrow("CHECK_UNAVAILABLE");
  });
  it("fails closed on malformed state and keeps it in the uncovered count", async () => {
    await pool.query("UPDATE platform_settings SET setting_value = '{invalid' WHERE setting_key='body_cinema_attestation:creator:2'");
    await expect(service.assertRenderAllowed(source)).rejects.toThrow("RENDER_DENIED");
    expect((await service.listUncovered(1)).creators.some(x => x.id === 2)).toBe(true);
  });
  it("records the owner-chat note only for an authorized and confirmed grant", async () => {
    const timestamp = "2026-12-22T02:59:59.000Z";
    const preview = await service.preview(1, ["4"]);
    await expect(service.grant(5, ["4"], preview.previewDigest, confirm, timestamp)).rejects.toThrow("FORBIDDEN");
    await expect(service.grant(1, ["4"], preview.previewDigest, "ATTEST ALL", timestamp)).rejects.toThrow("CONFIRMATION_REQUIRED");
    await expect(service.grant(1, ["4"], preview.previewDigest, confirm, "invalid")).rejects.toThrow("INVALID_INSTRUCTION_TIME");
    await service.grant(1, ["4"], preview.previewDigest, confirm, timestamp);
    const [rows] = await pool.query<any[]>("SELECT setting_value,updated_by FROM platform_settings WHERE setting_key='body_cinema_attestation:creator:4'");
    expect(JSON.parse(rows[0].setting_value)).toMatchObject({ status: "active", method: "owner_attested", by: 1, note: `owner chat instruction ${timestamp}` });
    expect(Number(rows[0].updated_by)).toBe(1);
  });
  it("records the exact owner test-account revocation note without changing grant audits", async () => {
    const note = "owner instruction: test or unidentified account";
    const [before] = await pool.query<any[]>("SELECT setting_key,setting_value,updated_by FROM platform_settings WHERE setting_key LIKE 'body_cinema_attestation_event:%' ORDER BY id");
    await expect(service.revoke(1, 4, "unreviewed note")).rejects.toThrow("INVALID_INSTRUCTION_NOTE");
    await expect(service.revoke(5, 4, note)).rejects.toThrow("FORBIDDEN");
    await service.revoke(1, 4, note);
    const [state] = await pool.query<any[]>("SELECT setting_value,updated_by FROM platform_settings WHERE setting_key='body_cinema_attestation:creator:4'");
    expect(JSON.parse(state[0].setting_value)).toMatchObject({ status: "revoked", by: 1, method: "owner_attested", note });
    expect(Number(state[0].updated_by)).toBe(1);
    const [after] = await pool.query<any[]>("SELECT setting_key,setting_value,updated_by FROM platform_settings WHERE setting_key LIKE 'body_cinema_attestation_event:%' ORDER BY id");
    expect(after.slice(0, before.length)).toEqual(before);
    expect(after).toHaveLength(before.length + 1);
    expect(JSON.parse(after[after.length - 1].setting_value)).toMatchObject({ type: "revoke", actor: 1, creator: 4, reason: "owner_revoked" });
  });
});
