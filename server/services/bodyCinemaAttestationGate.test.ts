import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { isBodyCinemaGovernedRender } from "./bodyCinemaGovernedJobClassifier";

const mocks = vi.hoisted(() => ({
  startRender: vi.fn(() => ({ id: "synthetic-render", status: "succeeded" })),
  assertRenderAllowed: vi.fn(async (_id: string) => undefined),
  resolveOwnedRenderSource: vi.fn(async (_creatorId: number, _url: string) => "00000000-0000-4000-8000-000000000123"),
  auditDeniedRenderAttempt: vi.fn(async () => undefined),
  captureBodyCinemaSource: vi.fn(async (_url: string, _copies: number) => ({ path: "/proc/synthetic-fd", size: 12, sourceSha256: "a".repeat(64), close: vi.fn(async () => undefined) })),
}));
vi.mock("./realRenderEngine", () => ({ startRender: mocks.startRender }));
vi.mock("./bodyCinemaSourceTrace", () => ({ captureBodyCinemaSource: mocks.captureBodyCinemaSource }));
vi.mock("./bodyCinemaCreatorAttestationService", () => ({
  assertRenderAllowed: mocks.assertRenderAllowed,
  resolveOwnedRenderSource: mocks.resolveOwnedRenderSource,
  auditDeniedRenderAttempt: mocks.auditDeniedRenderAttempt,
}));
import { startGuardedBodyCinemaRender } from "./bodyCinemaRenderBoundary";

const sourceUrl = "https://synthetic.invalid/source.mp4";
const request = { clips: [{ src: sourceUrl }] };
beforeEach(() => { vi.clearAllMocks(); });

describe("Body Cinema creator gate", () => {
  it("uses the resolved owned source before starting the unchanged renderer", async () => {
    const result = await startGuardedBodyCinemaRender({ creatorId: 2, sourceUrl, request });
    expect(result.id).toBe("synthetic-render");
    expect(mocks.resolveOwnedRenderSource).toHaveBeenCalledWith(2, sourceUrl);
    expect(mocks.assertRenderAllowed).toHaveBeenCalledWith("00000000-0000-4000-8000-000000000123");
    expect(mocks.assertRenderAllowed.mock.invocationCallOrder[0]).toBeLessThan(mocks.startRender.mock.invocationCallOrder[0]);
    expect(mocks.captureBodyCinemaSource).toHaveBeenCalledWith(sourceUrl, 1);
    expect(mocks.startRender).toHaveBeenCalledWith({ clips: [{ src: "/proc/synthetic-fd" }] });
    expect(result.sourceSha256).toBe("a".repeat(64));
  });
  it("never renders denied, missing, or mismatched sources", async () => {
    mocks.assertRenderAllowed.mockRejectedValueOnce(new Error("denied"));
    await expect(startGuardedBodyCinemaRender({ creatorId: 2, sourceUrl, request })).rejects.toThrow("denied");
    mocks.resolveOwnedRenderSource.mockRejectedValueOnce(new Error("missing"));
    await expect(startGuardedBodyCinemaRender({ creatorId: 2, sourceUrl, request })).rejects.toThrow("missing");
    await expect(startGuardedBodyCinemaRender({ creatorId: 2, sourceUrl, request: { clips: [{ src: "https://synthetic.invalid/other" }] } })).rejects.toThrow("MISMATCH");
    expect(mocks.auditDeniedRenderAttempt).toHaveBeenCalledOnce();
    expect(mocks.startRender).not.toHaveBeenCalled();
  });
  it("retains the snapshot until the render finishes and releases it on startup failure", async () => {
    vi.useFakeTimers();
    try {
      const close = vi.fn(async () => undefined);
      mocks.captureBodyCinemaSource.mockResolvedValueOnce({ path: "/proc/synthetic-fd", size: 12, sourceSha256: "b".repeat(64), close });
      mocks.startRender.mockReturnValueOnce({ id: "synthetic-queued", status: "processing" });
      const job = await startGuardedBodyCinemaRender({ creatorId: 2, sourceUrl, request });
      await vi.advanceTimersByTimeAsync(1000);
      expect(close).not.toHaveBeenCalled();
      job.status = "succeeded";
      await vi.advanceTimersByTimeAsync(1000);
      expect(close).toHaveBeenCalledOnce();
      const failedClose = vi.fn(async () => undefined);
      mocks.captureBodyCinemaSource.mockResolvedValueOnce({ path: "/proc/synthetic-fd", size: 12, sourceSha256: "c".repeat(64), close: failedClose });
      mocks.startRender.mockImplementationOnce(() => { throw new Error("synthetic failure"); });
      await expect(startGuardedBodyCinemaRender({ creatorId: 2, sourceUrl, request })).rejects.toThrow("synthetic failure");
      expect(failedClose).toHaveBeenCalledOnce();
    } finally { vi.useRealTimers(); }
  });
  it("distinguishes clone and director jobs without trusting creator-supplied tool metadata", () => {
    const base = { provider: "pollo", tool: undefined, mode: "ordinary", legacyBodyCinemaPilot: false, evidenceId: undefined, providerContract: undefined, cloneOnly: undefined, bodyCinemaExcluded: undefined, directorRequestId: undefined };
    expect(isBodyCinemaGovernedRender({ ...base, tool: "body_cinema", mode: "ref2video" })).toBe(true);
    expect(isBodyCinemaGovernedRender({ ...base, mode: "body-cinema-pre-provider-proof" })).toBe(true);
    expect(isBodyCinemaGovernedRender({ ...base, mode: "pilot", legacyBodyCinemaPilot: true })).toBe(true);
    for (const tool of ["trailer_maker", "kingcam_content", "creator_os"]) {
      expect(isBodyCinemaGovernedRender({ ...base, provider: "topaz", tool, directorRequestId: "server-director-request", mode: "topaz_proteus_precision_finish", evidenceId: "evidence", legacyBodyCinemaPilot: true })).toBe(false);
      expect(isBodyCinemaGovernedRender({ ...base, tool, evidenceId: "server-added-evidence" })).toBe(true);
    }
    expect(isBodyCinemaGovernedRender({ ...base, provider: "replicate", legacyBodyCinemaPilot: true, providerContract: "replicate_wan_2_7_videoedit_kingcam_clone_source_video", cloneOnly: true, bodyCinemaExcluded: true })).toBe(false);
    expect(isBodyCinemaGovernedRender({ ...base, provider: "replicate", legacyBodyCinemaPilot: true, providerContract: "replicate_wan_2_7_videoedit_source_video", cloneOnly: true, bodyCinemaExcluded: true })).toBe(true);
    expect(isBodyCinemaGovernedRender(base)).toBe(false);
  });
  it("covers the identified Body Cinema sinks, without testing unrelated sinks as failures", () => {
    const file = (name: string) => readFileSync(name, "utf8");
    const ordered = (text: string, first: string, second: string) => {
      expect(text.indexOf(first)).toBeGreaterThanOrEqual(0);
      expect(text.indexOf(second)).toBeGreaterThan(text.indexOf(first));
    };
    ordered(file("server/services/bodyCinemaRenderBoundary.ts"), "await assertRenderAllowed(sourceId)", "startRender(request)");
    const hd = file("server/services/bodyCinemaCandidateLifecycle.ts");
    expect(hd.match(/await assertRenderAllowed\(sourceId\)/g)).toHaveLength(2);
    ordered(hd.slice(hd.indexOf("await assertRenderAllowed(sourceId)", hd.indexOf("await assertRenderAllowed(sourceId)") + 1)), "await assertRenderAllowed(sourceId)", "await renderBodyCinemaHd(");
    ordered(file("server/services/bodyCinemaExistingMediaProofService.ts").slice(file("server/services/bodyCinemaExistingMediaProofService.ts").indexOf("export async function runBodyCinemaExistingMediaPreProviderProof")), "await assertRenderAllowed(sourceId)", "await downloadSource(asset, workspace)");
    const restoredProof = file("server/services/bodyCinemaExistingMediaProofService.ts").slice(file("server/services/bodyCinemaExistingMediaProofService.ts").indexOf("async function restorePersistedPreProviderAttestation"));
    ordered(restoredProof, "await assertRenderAllowed(canonicalSourceId)", "await persistBodyCinemaSourceMap(");
    const director = file("server/services/creationDirector.ts").slice(file("server/services/creationDirector.ts").indexOf("export async function renderSourcePreservingCreationPlan"));
    ordered(director, 'if (plan.tool === "body_cinema")', "await assertRenderAllowed(sourceId)");
    ordered(director, "await assertRenderAllowed(sourceId)", "await renderTracedBodyCinemaMaster(");
    expect(director).toContain("output = await renderVerifiedSourcePreservingMaster(renderRequest)");
    expect(director).toContain("...(sourceSha256 ? { sourceSha256 } : {})");
    const governed = file("server/services/governedPolloService.ts").slice(file("server/services/governedPolloService.ts").indexOf("export async function submitGovernedPolloJob"));
    ordered(governed, "isBodyCinemaGovernedRender(", "await assertRenderAllowed(sourceId)");
    ordered(governed, "await assertRenderAllowed(sourceId)", "return submitGovernedVaceLightingJob(");
    expect(file("server/routers/bodyCinemaRouter.ts")).toContain("await startGuardedBodyCinemaRender(");
    expect(file("server/routers/bodyCinemaRouter.ts")).toContain("sourceSha256: job.sourceSha256");
  });
});
