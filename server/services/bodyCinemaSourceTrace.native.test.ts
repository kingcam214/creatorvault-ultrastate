import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { describe, expect, it, vi } from "vitest";

// The hosted synthetic runner must have ffmpeg, Chromium, and >1 GiB free.
// No real creator footage, provider calls, or bypass of the disk guard is used.
describe.skipIf(process.env.CV_BODY_TRACE_NATIVE !== "1")("Body Cinema traced source: native synthetic render", () => {
  it("renders the private, fully hashed synthetic source with the unchanged Remotion composition", async () => {
    const directory = await fs.mkdtemp(path.join(os.tmpdir(), "body-cinema-native-test-"));
    const originalStorage = process.env.STORAGE_DIR;
    const originalFetch = globalThis.fetch;
    try {
      const clip = path.join(directory, "synthetic.mp4");
      await promisify(execFile)("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc2=s=160x160:r=15", "-t", "2", "-c:v", "libx264", "-pix_fmt", "yuv420p", clip]);
      const bytes = await fs.readFile(clip);
      const expected = createHash("sha256").update(bytes).digest("hex");
      process.env.STORAGE_DIR = directory;
      vi.stubGlobal("fetch", async (input: string | URL | Request, init?: RequestInit) => {
        const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
        if (url === "https://synthetic.invalid/source.mp4") return new Response(new Uint8Array(bytes));
        return originalFetch(input, init);
      });
      const { renderTracedBodyCinemaMaster } = await import("./bodyCinemaSourceTrace");
      const result = await renderTracedBodyCinemaMaster({ jobId: "body-cinema-synthetic", sourceVideoUrl: "https://synthetic.invalid/source.mp4" });
      expect(result.sourceSha256).toBe(expected);
      expect(result.render.success, "Synthetic Remotion render must complete").toBe(true);
      expect((await fs.stat(path.join(directory, "motion-body-cinema-synthetic.mp4"))).size).toBeGreaterThan(0);
    } finally {
      vi.unstubAllGlobals();
      if (originalStorage === undefined) delete process.env.STORAGE_DIR; else process.env.STORAGE_DIR = originalStorage;
      await fs.rm(directory, { recursive: true, force: true });
    }
  }, 180_000);
});
