import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const renderer = vi.hoisted(() => ({ render: vi.fn() }));
vi.mock("../remotion/remotionRenderService", () => ({ renderWithRemotion: renderer.render }));
import { captureBodyCinemaSource, renderTracedBodyCinemaMaster } from "./bodyCinemaSourceTrace";

const originalFetch = globalThis.fetch;
const sourceUrl = "https://synthetic.invalid/source.mp4";
let directory: string;
let synthetic: Buffer;
let currentSource: Buffer;
let sourceRequests: number;
let space: ReturnType<typeof vi.spyOn>;

beforeAll(async () => {
  directory = await fs.mkdtemp(path.join(os.tmpdir(), "body-cinema-trace-test-"));
  const clip = path.join(directory, "synthetic.mp4");
  await promisify(execFile)("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "color=c=red:s=64x64:r=8", "-t", "1", "-c:v", "libx264", "-pix_fmt", "yuv420p", clip]);
  synthetic = await fs.readFile(clip);
});
afterAll(async () => { if (directory) await fs.rm(directory, { recursive: true, force: true }); });
beforeEach(() => {
  currentSource = Buffer.from(synthetic);
  sourceRequests = 0;
  renderer.render.mockReset();
  // Tests simulate free space; production always calls the real statfs.
  space = vi.spyOn(fs, "statfs").mockResolvedValue({ bavail: 10 * 1024 * 1024, bsize: 4096 } as any);
  vi.stubGlobal("fetch", async (input: string | URL | Request, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    if (url === sourceUrl) {
      sourceRequests++;
      return new Response(new Uint8Array(currentSource), { headers: { "content-length": String(currentSource.length), "content-type": "video/mp4" } });
    }
    return originalFetch(input, init);
  });
});
afterEach(() => { space.mockRestore(); vi.unstubAllGlobals(); });

const digest = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");

describe("Body Cinema exact source tracing", () => {
  it("hashes a complete unlinked read-only snapshot, not a later version of the source", async () => {
    const expected = Buffer.from(currentSource);
    const snapshot = await captureBodyCinemaSource(sourceUrl, 2);
    try {
      currentSource.fill(0);
      expect(snapshot.sourceSha256).toBe(digest(expected));
      expect(snapshot.size).toBe(expected.length);
      expect(await fs.readFile(snapshot.path)).toEqual(expected);
      expect((await fs.stat(snapshot.path)).nlink).toBe(0);
      expect((await fs.stat(snapshot.path)).mode & 0o222).toBe(0);
      expect(sourceRequests).toBe(1);
    } finally { await snapshot.close(); }
    await expect(fs.stat(snapshot.path)).rejects.toThrow();
  });

  it("feeds Creation Director the same snapshot, including range requests, and releases the local server", async () => {
    const expected = Buffer.from(currentSource);
    let servedUrl = "";
    renderer.render.mockImplementation(async (contract: any) => {
      servedUrl = contract.sourceVideoUrl;
      currentSource.fill(0);
      const all = await fetch(servedUrl);
      expect(Buffer.from(await all.arrayBuffer())).toEqual(expected);
      const range = await fetch(servedUrl, { headers: { Range: "bytes=1-7" } });
      expect(range.status).toBe(206);
      expect(Buffer.from(await range.arrayBuffer())).toEqual(expected.subarray(1, 8));
      expect((await fetch(servedUrl + "-not-the-capability")).status).toBe(404);
      expect((await fetch(servedUrl, { headers: { Range: "bytes=999999999-" } })).status).toBe(416);
      expect(contract).toMatchObject({ mode: "source_preserving_master", width: 64, height: 64, fps: 8, preserveSourceAudio: true });
      return { success: true, videoUrl: "/uploads/synthetic-output.mp4" };
    });
    const result = await renderTracedBodyCinemaMaster({ jobId: "synthetic-job", sourceVideoUrl: sourceUrl });
    expect(result.sourceSha256).toBe(digest(expected));
    expect(result.source).toMatchObject({ width: 64, height: 64, fps: 8, durationSeconds: 1 });
    expect(sourceRequests).toBe(1);
    await expect(originalFetch(servedUrl)).rejects.toThrow();
  });

  it("cleans up after renderer failure and never returns raw source or filesystem errors", async () => {
    let servedUrl = "";
    renderer.render.mockImplementation(async (contract: any) => { servedUrl = contract.sourceVideoUrl; throw new Error("synthetic renderer failure"); });
    await expect(renderTracedBodyCinemaMaster({ jobId: "synthetic-job", sourceVideoUrl: sourceUrl })).rejects.toThrow("synthetic renderer failure");
    await expect(originalFetch(servedUrl)).rejects.toThrow();
    vi.stubGlobal("fetch", async () => { throw new Error("sensitive source details"); });
    await expect(captureBodyCinemaSource(sourceUrl)).rejects.toThrow("BODY_CINEMA_SOURCE_UNAVAILABLE");
  });

  it("rejects low disk, empty content, oversized content, and insecure director sources", async () => {
    space.mockResolvedValueOnce({ bavail: 1, bsize: 4096 } as any);
    await expect(captureBodyCinemaSource(sourceUrl)).rejects.toThrow("BODY_CINEMA_SOURCE_SPACE_UNAVAILABLE");
    expect(sourceRequests).toBe(0);
    vi.stubGlobal("fetch", async () => new Response(new Uint8Array(), { headers: { "content-length": "0" } }));
    await expect(captureBodyCinemaSource(sourceUrl)).rejects.toThrow("BODY_CINEMA_SOURCE_UNAVAILABLE");
    vi.stubGlobal("fetch", async () => new Response(new Uint8Array([1]), { headers: { "content-length": String(751 * 1024 * 1024) } }));
    await expect(captureBodyCinemaSource(sourceUrl)).rejects.toThrow("BODY_CINEMA_SOURCE_SIZE_UNAVAILABLE");
    await expect(renderTracedBodyCinemaMaster({ jobId: "synthetic-job", sourceVideoUrl: "http://synthetic.invalid/x" })).rejects.toThrow("BODY_CINEMA_SOURCE_UNAVAILABLE");
  });
});
