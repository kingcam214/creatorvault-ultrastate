import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { describe, expect, it, vi } from "vitest";

// The native generic-render check isolates the database boundary, not the renderer.
vi.mock("./bodyCinemaCreatorAttestationService", () => ({
  assertRenderAllowed: vi.fn(async () => undefined),
  resolveOwnedRenderSource: vi.fn(async () => "00000000-0000-4000-8000-000000000123"),
  auditDeniedRenderAttempt: vi.fn(async () => undefined),
}));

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

  it.skipIf(process.env.CV_BODY_TRACE_NATIVE_GENERIC_ISOLATED !== "1")("renders and records the exact copied synthetic source in the unchanged generic engine", async () => {
    // The unchanged engine has hard-coded output paths. Never run this check on
    // a machine with an existing render workspace or files in its upload root.
    expect(await fs.readdir("/root/uploads")).toEqual([]);
    await expect(fs.stat("/tmp/vaultx-render")).rejects.toMatchObject({ code: "ENOENT" });
    const directory = await fs.mkdtemp(path.join(os.tmpdir(), "body-cinema-native-generic-"));
    const originalFetch = globalThis.fetch;
    let jobId: string | undefined;
    try {
      const clip = path.join(directory, "synthetic.mp4");
      await promisify(execFile)("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc2=s=128x128:r=8", "-t", "1", "-c:v", "libx264", "-pix_fmt", "yuv420p", clip]);
      const bytes = await fs.readFile(clip);
      const expected = createHash("sha256").update(bytes).digest("hex");
      const sourceUrl = "https://synthetic.invalid/generic-source.mp4";
      vi.stubGlobal("fetch", async (input: string | URL | Request, init?: RequestInit) => {
        const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
        if (url === sourceUrl) return new Response(new Uint8Array(bytes));
        return originalFetch(input, init);
      });
      const { startGuardedBodyCinemaRender } = await import("./bodyCinemaRenderBoundary");
      const job = await startGuardedBodyCinemaRender({ creatorId: 2, sourceUrl, request: { clips: [{ src: sourceUrl }], aspect: "1:1" } });
      jobId = job.id;
      expect(job.sourceSha256).toBe(expected);
      const copied = await fs.readFile(path.join("/tmp/vaultx-render", job.id, "src-0.mp4"));
      expect(createHash("sha256").update(copied).digest("hex")).toBe(expected);
      const deadline = Date.now() + 120_000;
      while (job.status !== "succeeded" && job.status !== "failed" && Date.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 250));
      }
      expect(job.error || job.status).toBe("succeeded");
      const records = JSON.parse(await fs.readFile("/root/uploads/render-jobs.json", "utf8")) as Array<{ id: string; sourceSha256?: string }>;
      expect(records.find(record => record.id === job.id)?.sourceSha256).toBe(expected);
      expect((await fs.stat(path.join("/root/uploads/renders", job.id, `vaultx-edit-${job.id}.mp4`))).size).toBeGreaterThan(0);
    } finally {
      vi.unstubAllGlobals();
      await fs.rm(directory, { recursive: true, force: true });
      if (jobId) {
        await fs.rm(path.join("/root/uploads/renders", jobId), { recursive: true, force: true });
        await fs.rm(path.join("/tmp/vaultx-render", jobId), { recursive: true, force: true });
      }
      await fs.rm("/root/uploads/render-jobs.json", { force: true });
    }
  }, 180_000);
});
