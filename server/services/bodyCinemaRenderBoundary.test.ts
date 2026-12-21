import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ start: vi.fn() }));
vi.mock("./realRenderEngine", () => ({ startRender: mocks.start }));
import { startGuardedBodyCinemaRender } from "./bodyCinemaRenderBoundary";

const sourceUrl = "https://example.invalid/source.mp4";
const request = { clips: [{ src: sourceUrl, type: "video" as const }] };

describe("Body Cinema dispatcher (mocked; no media)", () => {
  beforeEach(() => { vi.clearAllMocks(); mocks.start.mockResolvedValue({ id: "job", status: "queued" }); });
  it("delegates to the mandatory shared boundary with the creator, not a callback", async () => {
    await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request })).resolves.toMatchObject({ id: "job" });
    expect(mocks.start).toHaveBeenCalledWith(request, 7);
  });
  it("propagates admission denial without returning a job", async () => {
    mocks.start.mockRejectedValue(new Error("revoked"));
    await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request })).rejects.toThrow("revoked");
  });
  it("rejects empty or mixed-source clips before dispatch", async () => {
    await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request: { clips: [] } })).rejects.toThrow("SOURCE_MISMATCH");
    await expect(startGuardedBodyCinemaRender({ creatorId: 7, sourceUrl, request: { clips: [{ src: "https://example.invalid/other" }] } })).rejects.toThrow("SOURCE_MISMATCH");
    expect(mocks.start).not.toHaveBeenCalled();
  });
});
