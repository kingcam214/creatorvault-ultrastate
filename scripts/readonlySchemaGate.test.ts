import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

const fake = vi.hoisted(() => ({ queries: [] as string[], mode: "pending26" }));
const runtimeColumns: Record<string, string[]> = {
  creation_projects: ["id","creator_id","title","intent","output_purpose","state","source_media_asset_id","source_evidence_id","treatment_id","identity_reference","audio_asset_id","creation_director_request_id","render_job_id","accepted_media_asset_id","social_package_id","metadata_json","created_at","updated_at"],
  creation_project_events: ["id","project_id","actor_id","event_type","detail_json","created_at"],
  media_assets: ["id","user_id","source_type","asset_type","file_name","original_name","mime_type","file_size","storage_path","public_url","thumbnail_url","duration","width","height","status","created_by_feature"],
  trailer_projects: ["id","user_id","project_name","project_type","title","concept","script_text","format","source_asset_id","scenes_json","hooks","hook_variants","status","created_at","updated_at"],
};
vi.mock("./consolidatedMigrations", () => ({ inspectConsolidatedMigrations: async () => ({ pending: [], alreadyApplied: ["0024_stripe_creator_net_payouts", "0025_persona_vault_chained_continuity"] }) }));
vi.mock("mysql2/promise", () => ({ default: { createConnection: async () => ({
  execute: async (sql: string, values: (string | number)[] = []) => {
    fake.queries.push(sql);
    if (!/^SELECT\b/i.test(sql.trim())) throw new Error("WRITE_ATTEMPT");
    if (sql.includes("GET_LOCK")) return [[{ acquired: 1 }]];
    if (sql.includes("RELEASE_LOCK")) return [[{ released: 1 }]];
    if (sql.includes("information_schema.TABLES") && sql.includes("SELECT 1")) return [values[0] === "body_cinema_candidate_lifecycles" ? [] : [{ present: 1 }]];
    if (sql.includes("information_schema.TABLES") && sql.includes("ENGINE")) return [[{ ENGINE: "InnoDB" }]];
    if (sql.includes("information_schema.COLUMNS")) {
      const table = String(values[0]);
      if (table === "__drizzle_migrations") return [[
        {COLUMN_NAME:"id", DATA_TYPE:"bigint", COLUMN_TYPE:"bigint unsigned", IS_NULLABLE:"NO", CHARACTER_MAXIMUM_LENGTH:null, DATETIME_PRECISION:null, COLUMN_DEFAULT:null, EXTRA:"auto_increment", GENERATION_EXPRESSION:""},
        {COLUMN_NAME:"hash", DATA_TYPE:"text", COLUMN_TYPE:"text", IS_NULLABLE:"NO", CHARACTER_MAXIMUM_LENGTH:null, DATETIME_PRECISION:null, COLUMN_DEFAULT:null, EXTRA:"", GENERATION_EXPRESSION:""},
        {COLUMN_NAME:"created_at", DATA_TYPE:"bigint", COLUMN_TYPE:"bigint", IS_NULLABLE:"YES", CHARACTER_MAXIMUM_LENGTH:null, DATETIME_PRECISION:null, COLUMN_DEFAULT:null, EXTRA:"", GENERATION_EXPRESSION:""},
      ]];
      return [(runtimeColumns[table] ?? []).map(name => ({ COLUMN_NAME:name, DATA_TYPE:"text", COLUMN_TYPE:"text", IS_NULLABLE:"YES", CHARACTER_MAXIMUM_LENGTH:null, DATETIME_PRECISION:null, COLUMN_DEFAULT:null, EXTRA:"", GENERATION_EXPRESSION:"" }))];
    }
    if (sql.includes("information_schema.STATISTICS")) return [[{ INDEX_NAME:"PRIMARY", NON_UNIQUE:0, SEQ_IN_INDEX:1, COLUMN_NAME:"id" }]];
    if (sql.includes("WHERE hash = ? OR created_at = ?")) {
      const when = Number(values[1]);
      if (fake.mode === "pending26" || (fake.mode === "pending27" && when === 1791993600000)) return [[]];
      return [[{ hash: values[0], created_at: when }]];
    }
    throw new Error(`Unexpected query: ${sql}`);
  }, end: async () => undefined,
}) } }));
import { verifyBodyCinemaPhaseAMigrationReadOnly } from "./bodyCinemaPhaseAMigration";
const root = path.resolve(import.meta.dirname, "..");
beforeEach(() => { fake.queries.length = 0; });
describe("read-only migration preflight", () => {
  it.each([
    ["pending26", "BODY_CINEMA_PHASE_A_MIGRATION_PENDING"],
    ["pending27", "BODY_CINEMA_PHASE_A_SCOPE_MIGRATION_PENDING"],
    ["missing-table", "BODY_CINEMA_PHASE_A_RECORDED_SCOPE_SCHEMA_MISMATCH"],
  ])("rejects %s with SELECT-only queries and releases the lock", async (mode, code) => {
    fake.mode = mode;
    await expect(verifyBodyCinemaPhaseAMigrationReadOnly("mysql://synthetic", root)).rejects.toMatchObject({ code });
    expect(fake.queries.some(sql => sql.includes("GET_LOCK"))).toBe(true);
    expect(fake.queries.some(sql => sql.includes("RELEASE_LOCK"))).toBe(true);
    expect(fake.queries.every(sql => /^SELECT\b/i.test(sql.trim()))).toBe(true);
  });
});
