import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ spawn: vi.fn(), mkdirSync: vi.fn(), writeFileSync: vi.fn(), copyFileSync: vi.fn(), resolve: vi.fn(), gate: vi.fn() }));
vi.mock("fs", () => ({ existsSync: vi.fn(() => false), mkdirSync: mocks.mkdirSync, writeFileSync: mocks.writeFileSync, copyFileSync: mocks.copyFileSync }));
vi.mock("child_process", () => ({ spawn: mocks.spawn, execSync: vi.fn() }));
vi.mock("./bodyCinemaCreatorAttestationService", () => ({ assertRenderAllowed: mocks.gate, resolveOwnedRenderSource: mocks.resolve }));
import { startRender } from "./realRenderEngine";

const a = "https://example.invalid/a.mp4", b = "https://example.invalid/b.mp4";
const aId = "6c2a8d26-cc24-4466-9a72-3e6cd2707b20", bId = "c629eaf2-b57e-4b7d-ad16-7636d7b28750";
const request = () => ({ clips: [{ src: a, type: "video" as const }, { src: b, type: "video" as const }] });

beforeEach(() => {
  vi.resetAllMocks();
  mocks.resolve.mockImplementation(async (owner: number, url: string) => {
    if (owner !== 7 || ![a, b].includes(url)) throw new Error("unowned or unknown");
    return url === a ? aId : bId;
  });
  mocks.gate.mockResolvedValue(undefined);
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("synthetic fetch stop")));
});
afterEach(() => vi.unstubAllGlobals());

describe("shared real-render admission and worker (synthetic; no media)", () => {
  for (const state of ["pending", "revoked", "no-row", "database-error"]) {
    it(`denies ${state} on any clip before queuing or media access`, async () => {
      mocks.gate.mockImplementation(async (id: string) => { if (id === bId) throw new Error(state); });
      await expect(startRender(request(), 7)).rejects.toThrow(state);
      expect(mocks.gate.mock.calls.map(c => c[0])).toEqual([aId, bId]);
      expect(fetch).not.toHaveBeenCalled();
      expect(mocks.spawn).not.toHaveBeenCalled();
      expect(mocks.copyFileSync).not.toHaveBeenCalled();
    });
  }
  it("fails closed for unknown sources and does not trust a video label or file extension", async () => {
    await expect(startRender({ clips: [{ src: "https://example.invalid/fake.png", type: "video" }] }, 7)).rejects.toThrow("unknown");
    await expect(startRender(request(), 8)).rejects.toThrow("unowned");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("rechecks every clip before reading any when revocation follows admission", async () => {
    let release!: () => void;
    const paused = new Promise<void>(resolve => { release = resolve; });
    let active = true, checks = 0;
    mocks.gate.mockImplementation(async (id: string) => {
      checks++;
      if (checks === 3) await paused;
      if (!active && id === bId) throw new Error("revoked");
    });
    const job = await startRender(request(), 7);
    expect(job.status).toBe("queued");
    active = false; release();
    await vi.waitFor(() => expect(job.status).toBe("failed"));
    expect(job.error).toBe("revoked");
    expect(mocks.gate.mock.calls.map(c => c[0])).toEqual([aId, bId, aId, bId]);
    expect(fetch).not.toHaveBeenCalled();
    expect(mocks.spawn).not.toHaveBeenCalled();
    expect(mocks.copyFileSync).not.toHaveBeenCalled();
  });
  it("rejects a changed source mapping at worker start", async () => {
    let n = 0;
    mocks.resolve.mockImplementation(async (_owner: number, url: string) => {
      n++; return n === 3 ? bId : url === a ? aId : bId;
    });
    const job = await startRender(request(), 7);
    await vi.waitFor(() => expect(job.status).toBe("failed"));
    expect(job.error).toContain("SOURCE_CHANGED");
    expect(fetch).not.toHaveBeenCalled();
    expect(mocks.spawn).not.toHaveBeenCalled();
  });
  it("uses a private request snapshot and reaches only mocked media access after checks", async () => {
    let release!: () => void;
    const paused = new Promise<void>(resolve => { release = resolve; });
    let n = 0;
    mocks.gate.mockImplementation(async () => { if (++n === 3) await paused; });
    const input = request();
    const job = await startRender(input, 7);
    input.clips[0].src = "https://example.invalid/replaced.mp4";
    release();
    await vi.waitFor(() => expect(job.status).toBe("failed"));
    expect(fetch).toHaveBeenCalledWith(a);
    expect(mocks.resolve.mock.calls.every(c => [a, b].includes(c[1]))).toBe(true);
    expect(mocks.spawn).not.toHaveBeenCalled();
  });
});
