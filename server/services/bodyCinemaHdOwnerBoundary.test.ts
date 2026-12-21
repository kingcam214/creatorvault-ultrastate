import { randomUUID } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ gate: vi.fn(), render: vi.fn() }));
vi.mock("./bodyCinemaCreatorAttestationService", () => ({ assertRenderAllowed: mocks.gate }));
vi.mock("./bodyCinemaHdRenderEngine", () => ({ renderBodyCinemaHd: mocks.render }));
vi.mock("./bodyCinemaHdBlueprint", () => ({ compileBodyCinemaHdRecipe: vi.fn() }));
vi.mock("./bodyCinemaSourceMapService", () => ({ deriveBodyDirectedSourceMap: vi.fn(), assessBodyDirectedTreatment: vi.fn() }));
vi.mock("./bodyCinemaEditBlueprintService", () => ({ compileBodyDirectedPlan: vi.fn(), recommendBodyDirectedOptions: vi.fn() }));
vi.mock("../db", () => ({ getDb: vi.fn() }));
vi.mock("./realRenderEngine", () => ({ startRender: vi.fn() }));
vi.mock("fs/promises", async importOriginal => ({ ...(await importOriginal<typeof import("fs/promises")>()), mkdir: vi.fn(async () => undefined), lstat: vi.fn(async () => ({ isDirectory: () => true, isSymbolicLink: () => false, uid: process.getuid?.(), mode: 0o700 })) }));

import { BodyCinemaCandidateLifecycleService } from "./bodyCinemaCandidateLifecycle";

const authorization = {
  version: "body_cinema.hd_private_review_authorization.v1" as const,
  ownSource: true as const, performerLikenessConsent: true as const,
  watchedSelectedNativeRanges: true as const, completeHeadAndChinVisible: true as const,
  purpose: "private_hd_candidate_review" as const, externalCostCeilingUsd: 0 as const,
  noPublication: true as const, acknowledgesNoIndependentVerification: true as const,
};

function fixture() {
  const lifecycleId = randomUUID(), jobId = randomUUID();
  const sourceId = "6c2a8d26-cc24-4466-9a72-3e6cd2707b20";
  const recipe = {
    version: "body_cinema.hd_recipe.v1", sourceSha256: "a".repeat(64), sourceAssetId: sourceId,
    bodyFocusId: "full_body", bodyFocusLabel: "Full body", editStyleId: "main_character",
    editStyleName: "Main character", visualGradeId: "la_reina",
    segments: [{ startMs: 0, endMs: 4000 }, { startMs: 4000, endMs: 8000 }, { startMs: 8000, endMs: 12000 }],
    width: 1920, height: 1080, durationSeconds: 12, framing: "complete_native_source",
  };
  let current: any = {
    version: "body_cinema.hd_job.v1", id: jobId, lifecycleId, creatorId: 7,
    treatmentHash: "b".repeat(64), recipe, recipeHash: "c".repeat(64), status: "prepared",
    createdAt: new Date().toISOString(), startedAt: null, completedAt: null,
    error: null, candidate: null, ownerAcceptance: "not_reviewed", externalCostUsd: 0, providerCallMade: false,
  };
  const connection = {
    query: vi.fn(async (sql: string) => sql.includes("GET_LOCK") ? [[{ acquired: 1 }]] : [[]]),
    execute: vi.fn(async () => [{}]), release: vi.fn(),
  };
  const service = new BodyCinemaCandidateLifecycleService({ getConnection: async () => connection } as any);
  const s = service as any;
  s.transaction = async (fn: any) => fn(connection);
  s.lockBodyDirectedRow = vi.fn(async () => ({ project_id: "project", source_asset_id: sourceId }));
  s.reverifyFrozenSource = vi.fn(async () => ({ snapshot: { assetId: sourceId } }));
  s.readBodyDirectedRecord = vi.fn(async () => ({}));
  s.readBodyDirectedProject = vi.fn(async () => ({ metadata_json: { bodyCinemaHdRenderV1: current } }));
  s.parseHdJob = vi.fn((value: any) => value);
  s.saveHdJob = vi.fn(async (_connection: any, _row: any, _metadata: any, value: any) => { current = value; });
  s.openPlayback = vi.fn(async () => ({ handle: { fd: 123, close: vi.fn(async () => {}) } }));
  return { service, s, input: { creatorId: 7, id: lifecycleId, jobId, recipeHash: current.recipeHash, authorization }, getCurrent: () => current, connection };
}

describe("HD admission and worker owner-attestation checks (mocked, no media)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.CREATORVAULT_LOCAL_PROOF_MODE = "1";
    process.env.CREATORVAULT_BODY_CINEMA_TEST_STORAGE_ROOT = "/tmp/creatorvault-cv-video-026-boundary";
    mocks.gate.mockResolvedValue(undefined);
    mocks.render.mockRejectedValue(new Error("synthetic renderer stop"));
  });
  for (const status of ["pending", "revoked", "no-row", "gate-error"]) {
    it(`rejects ${status} before queueing or invoking HD renderer`, async () => {
      const f = fixture();
      mocks.gate.mockRejectedValue(new Error(status));
      await expect(f.service.executeHdRender(f.input)).rejects.toThrow(status);
      expect(f.getCurrent().status).toBe("prepared");
      expect(mocks.render).not.toHaveBeenCalled();
      expect(mocks.gate).toHaveBeenCalledWith("6c2a8d26-cc24-4466-9a72-3e6cd2707b20");
      expect(f.connection.release).toHaveBeenCalled();
    });
  }
  it("re-reads the gate after admission and does not render after revocation", async () => {
    const f = fixture();
    let active = true;
    mocks.gate.mockImplementation(async () => { if (!active) throw new Error("revoked"); });
    f.s.openPlayback.mockImplementation(async () => {
      active = false;
      return { handle: { fd: 123, close: vi.fn(async () => {}) } };
    });
    const job = await f.service.executeHdRender(f.input);
    expect(job.status).toBe("rendering");
    await vi.waitFor(() => expect(f.getCurrent().status).toBe("failed"));
    expect(mocks.gate).toHaveBeenCalledTimes(2);
    expect(mocks.render).not.toHaveBeenCalled();
  });
  it("reaches only the mocked renderer when both checks pass", async () => {
    const f = fixture();
    await f.service.executeHdRender(f.input);
    await vi.waitFor(() => expect(f.getCurrent().status).toBe("failed"));
    expect(mocks.gate).toHaveBeenCalledTimes(2);
    expect(mocks.render).toHaveBeenCalledTimes(1);
  });
  it("does not nest the independent audited gate inside source-locking lifecycle transactions", async () => {
    const f = fixture();
    let inTransaction = false;
    f.s.transaction = async (fn: any) => {
      if (inTransaction) throw new Error("nested transaction");
      inTransaction = true;
      try { return await fn(f.connection); } finally { inTransaction = false; }
    };
    mocks.gate.mockImplementation(async () => { if (inTransaction) throw new Error("gate under lifecycle lock"); });
    await f.service.executeHdRender(f.input);
    await vi.waitFor(() => expect(f.getCurrent().status).toBe("failed"));
    expect(mocks.gate).toHaveBeenCalledTimes(2);
    expect(mocks.render).toHaveBeenCalledTimes(1);
  });
  it("rejects a changed source between preflight and admission", async () => {
    const f = fixture();
    f.s.reverifyFrozenSource.mockResolvedValue({ snapshot: { assetId: "c629eaf2-b57e-4b7d-ad16-7636d7b28750" } });
    await expect(f.service.executeHdRender(f.input)).rejects.toThrow("source changed");
    expect(f.getCurrent().status).toBe("prepared");
    expect(mocks.render).not.toHaveBeenCalled();
  });
});
