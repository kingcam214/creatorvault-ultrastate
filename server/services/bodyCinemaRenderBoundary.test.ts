import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ gate: vi.fn(), resolve: vi.fn(), start: vi.fn() }));
vi.mock("./bodyCinemaCreatorAttestationService", () => ({ assertRenderAllowed: mocks.gate, resolveOwnedRenderSource: mocks.resolve }));
vi.mock("./realRenderEngine", () => ({ startRender: mocks.start }));
import { startGuardedBodyCinemaRender } from "./bodyCinemaRenderBoundary";

const id = "6c2a8d26-cc24-4466-9a72-3e6cd2707b20";
const sourceUrl = "https://example.invalid/source.mp4";
const request = { clips: [{ src: sourceUrl, type: "video" as const }] };

describe("Body Cinema legacy dispatcher (mocked; no media)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.resolve.mockResolvedValue(id);
    mocks.gate.mockResolvedValue(undefined);
    mocks.start.mockReturnValue({ id: "job", status: "queued" });
  });
  for (const status of ["pending", "revoked", "no-row", "database-error"]) {
    it(`does not dispatch on ${status}`, async () => {
      mocks.gate.mockRejectedValue(new Error(status));
      await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request })).rejects.toThrow(status);
      expect(mocks.gate).toHaveBeenCalledWith(id);
      expect(mocks.start).not.toHaveBeenCalled();
    });
  }
  it("re-resolves the exact owned UUID and detects revocation at worker start", async () => {
    await startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request });
    const check = mocks.start.mock.calls[0][1];
    mocks.gate.mockRejectedValueOnce(new Error("revoked"));
    await expect(check()).rejects.toThrow("revoked");
    expect(mocks.resolve).toHaveBeenCalledTimes(2);
    expect(mocks.resolve).toHaveBeenCalledWith(7, sourceUrl);
    expect(mocks.gate).toHaveBeenCalledTimes(2);
  });
  it("fails closed if the asset mapping changes or lookup is unavailable", async () => {
    await startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request });
    const check = mocks.start.mock.calls[0][1];
    mocks.resolve.mockResolvedValueOnce("c629eaf2-b57e-4b7d-ad16-7636d7b28750");
    await expect(check()).rejects.toThrow("SOURCE_CHANGED");
    expect(mocks.gate).toHaveBeenCalledTimes(1);
    mocks.resolve.mockRejectedValueOnce(new Error("unavailable"));
    await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request })).rejects.toThrow("unavailable");
    expect(mocks.start).toHaveBeenCalledTimes(1);
  });
  it("rejects empty or mixed-source clips before lookup", async () => {
    await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request: { clips: [] } })).rejects.toThrow("SOURCE_MISMATCH");
    await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request: { clips: [{ src: "https://example.invalid/other" }] } })).rejects.toThrow("SOURCE_MISMATCH");
    expect(mocks.resolve).not.toHaveBeenCalled();
    expect(mocks.start).not.toHaveBeenCalled();
  });
});
