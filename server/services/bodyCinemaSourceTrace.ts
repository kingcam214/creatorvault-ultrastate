import { execFile } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { createReadStream, promises as fs } from "node:fs";
import { createServer, type Server } from "node:http";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { renderWithRemotion, type SourceVideoInspection } from "../remotion/remotionRenderService";

const execFileAsync = promisify(execFile);
const MAX_SOURCE_BYTES = 750 * 1024 * 1024;
const MIN_FREE_BYTES = 1024 * 1024 * 1024;
const CHECK_INTERVAL_BYTES = 8 * 1024 * 1024;

export type BodyCinemaSourceSnapshot = {
  readonly sourceSha256: string;
  readonly size: number;
  /** An unlinked, read-only descriptor; valid only until close is called. */
  readonly path: string;
  close(): Promise<void>;
};

async function requireSpace(size: number, additionalCopies: number): Promise<void> {
  const info = await fs.statfs(os.tmpdir());
  const free = Number(info.bavail) * Number(info.bsize);
  if (!Number.isSafeInteger(free) || free < MIN_FREE_BYTES + size * additionalCopies) {
    throw new Error("BODY_CINEMA_SOURCE_SPACE_UNAVAILABLE");
  }
}

/**
 * Capture and hash the exact complete bytes the renderer will read. The inode is
 * unlinked immediately and survives only through a read-only file descriptor;
 * process termination automatically releases it. The hash is trace data, not a
 * consent check, and is never compared with a client-supplied fingerprint.
 */
export async function captureBodyCinemaSource(sourceUrl: string, additionalCopies = 1): Promise<BodyCinemaSourceSnapshot> {
  let directory: string | undefined;
  let writer: Awaited<ReturnType<typeof fs.open>> | undefined;
  let reader: Awaited<ReturnType<typeof fs.open>> | undefined;
  let response: Response | undefined;
  try {
    const parsed = new URL(sourceUrl);
    if (!["http:", "https:"].includes(parsed.protocol) || !Number.isSafeInteger(additionalCopies) || additionalCopies < 0 || additionalCopies > 100) {
      throw new Error("BODY_CINEMA_SOURCE_UNAVAILABLE");
    }
    await requireSpace(0, additionalCopies);
    response = await fetch(sourceUrl, { redirect: "follow", signal: AbortSignal.timeout(300_000) });
    if (!response.ok || !response.body) throw new Error("BODY_CINEMA_SOURCE_UNAVAILABLE");
    const advertised = Number(response.headers.get("content-length") || 0);
    if (!Number.isSafeInteger(advertised) || advertised < 0 || advertised > MAX_SOURCE_BYTES) throw new Error("BODY_CINEMA_SOURCE_SIZE_UNAVAILABLE");
    if (advertised) await requireSpace(advertised, additionalCopies + 1);

    directory = await fs.mkdtemp(path.join(os.tmpdir(), "body-cinema-source-"));
    const temporary = path.join(directory, "source");
    writer = await fs.open(temporary, "wx+", 0o600);
    // No public URL or persistent named copy exists, even while rendering.
    await fs.unlink(temporary);
    await fs.rmdir(directory);
    directory = undefined;
    const hash = createHash("sha256");
    const body = response.body.getReader();
    let size = 0;
    let lastSpaceCheck = 0;
    try {
      for (;;) {
        const next = await body.read();
        if (next.done) break;
        const chunk = next.value;
        size += chunk.byteLength;
        if (size > MAX_SOURCE_BYTES) throw new Error("BODY_CINEMA_SOURCE_SIZE_UNAVAILABLE");
        if (size - lastSpaceCheck >= CHECK_INTERVAL_BYTES) {
          await requireSpace(size, additionalCopies);
          lastSpaceCheck = size;
        }
        let position = 0;
        while (position < chunk.byteLength) {
          const result = await writer.write(chunk, position, chunk.byteLength - position, null);
          if (result.bytesWritten <= 0) throw new Error("BODY_CINEMA_SOURCE_UNAVAILABLE");
          position += result.bytesWritten;
        }
        hash.update(chunk);
      }
    } finally {
      await body.cancel().catch(() => undefined);
      body.releaseLock();
    }
    if (!size) throw new Error("BODY_CINEMA_SOURCE_UNAVAILABLE");
    await requireSpace(size, additionalCopies);
    await writer.sync();
    await writer.chmod(0o400);
    reader = await fs.open(`/proc/${process.pid}/fd/${writer.fd}`, "r");
    await writer.close();
    writer = undefined;
    const held = reader;
    reader = undefined;
    let closed = false;
    return {
      sourceSha256: hash.digest("hex"),
      size,
      path: `/proc/${process.pid}/fd/${held.fd}`,
      close: async () => { if (!closed) { closed = true; await held.close(); } },
    };
  } catch (error) {
    if (response?.body && !response.body.locked) await response.body.cancel().catch(() => undefined);
    await reader?.close().catch(() => undefined);
    await writer?.close().catch(() => undefined);
    if (directory) await fs.rm(directory, { recursive: true, force: true }).catch(() => undefined);
    const code = error instanceof Error && /^BODY_CINEMA_SOURCE_[A-Z_]+$/.test(error.message) ? error.message : "BODY_CINEMA_SOURCE_UNAVAILABLE";
    throw new Error(code);
  }
}

async function inspectSnapshot(snapshot: BodyCinemaSourceSnapshot): Promise<SourceVideoInspection> {
  try {
    const { stdout } = await execFileAsync("ffprobe", [
      "-v", "error", "-select_streams", "v:0",
      "-show_entries", "stream=width,height,r_frame_rate:format=duration",
      "-of", "json", snapshot.path,
    ], { maxBuffer: 1024 * 1024, timeout: 30_000 });
    const parsed = JSON.parse(stdout) as { streams?: Array<{ width?: number; height?: number; r_frame_rate?: string }>; format?: { duration?: string } };
    const stream = parsed.streams?.[0];
    const [numerator, denominator] = String(stream?.r_frame_rate || "").split("/").map(Number);
    const fps = denominator > 0 ? numerator / denominator : 0;
    const durationSeconds = Number(parsed.format?.duration || 0);
    const width = Number(stream?.width || 0);
    const height = Number(stream?.height || 0);
    if (!Number.isFinite(durationSeconds) || durationSeconds <= 0 || !Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0 || !Number.isFinite(fps) || fps <= 0) throw new Error();
    return { durationSeconds, width, height, fps };
  } catch {
    throw new Error("BODY_CINEMA_SOURCE_INSPECTION_UNAVAILABLE");
  }
}

function rangeFor(header: string | undefined, size: number): { start: number; end: number } | null {
  if (!header) return { start: 0, end: size - 1 };
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  let start: number;
  let end: number;
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return null;
    start = Math.max(0, size - suffix); end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Number(match[2]) : size - 1;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || end < start) return null;
    end = Math.min(end, size - 1);
  }
  return { start, end };
}

/** Serve only the unlinked snapshot, on loopback, behind an unguessable path. */
async function serveSnapshot(snapshot: BodyCinemaSourceSnapshot): Promise<{ server: Server; url: string }> {
  const route = `/${randomUUID()}`;
  const server = createServer((request, response) => {
    if (request.url !== route || !["GET", "HEAD"].includes(request.method || "")) {
      response.writeHead(404).end(); return;
    }
    const range = rangeFor(request.headers.range, snapshot.size);
    if (!range) { response.writeHead(416, { "Content-Range": `bytes */${snapshot.size}` }).end(); return; }
    const headers: Record<string, string | number> = {
      "Accept-Ranges": "bytes", "Content-Type": "video/mp4", "Cache-Control": "no-store",
      "Content-Length": range.end - range.start + 1,
      "Access-Control-Allow-Origin": "*",
    };
    if (request.headers.range) headers["Content-Range"] = `bytes ${range.start}-${range.end}/${snapshot.size}`;
    response.writeHead(request.headers.range ? 206 : 200, headers);
    if (request.method === "HEAD") { response.end(); return; }
    const stream = createReadStream(snapshot.path, { start: range.start, end: range.end });
    stream.on("error", () => response.destroy());
    response.on("close", () => stream.destroy());
    stream.pipe(response);
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => { server.removeListener("error", reject); resolve(); });
  });
  const address = server.address();
  if (!address || typeof address === "string") { server.close(); throw new Error("BODY_CINEMA_SOURCE_UNAVAILABLE"); }
  return { server, url: `http://127.0.0.1:${address.port}${route}` };
}

/** Body Cinema only: use the same Remotion composition and encoding settings. */
export async function renderTracedBodyCinemaMaster(input: { jobId: string; sourceVideoUrl: string; preserveSourceAudio?: boolean }) {
  if (!/^https:\/\//i.test(input.sourceVideoUrl)) throw new Error("BODY_CINEMA_SOURCE_UNAVAILABLE");
  const snapshot = await captureBodyCinemaSource(input.sourceVideoUrl);
  let server: Server | undefined;
  try {
    const source = await inspectSnapshot(snapshot);
    const served = await serveSnapshot(snapshot);
    server = served.server;
    const render = await renderWithRemotion({
      jobId: input.jobId, mode: "source_preserving_master", baseImagePath: "", baseImageUrl: "",
      sourceVideoUrl: served.url, width: source.width, height: source.height, fps: source.fps || 30,
      durationSeconds: source.durationSeconds, motionPreset: "neon_pulse", premiumMode: false,
      cinematicMode: false, artistName: "", songTitle: "", subtitle: "", textPreset: "none",
      accentColor: "", textColor: "", fontFamily: "", preserveSourceAudio: input.preserveSourceAudio !== false,
    });
    return { source, render, sourceSha256: snapshot.sourceSha256 };
  } finally {
    if (server) {
      server.closeAllConnections();
      await new Promise<void>(resolve => server!.close(() => resolve()));
    }
    await snapshot.close();
  }
}
