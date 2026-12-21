/**
 * ============================================================================
 * REAL RENDER ENGINE — ffmpeg-backed video editor for VaultX
 *
 * This is NOT a spec/JSON exporter. It actually processes video with ffmpeg
 * on the VPS and writes a finished MP4 to durable public storage.
 *
 * Technical operations only:
 *   - Multi-clip trim + hard concat
 *   - Aspect-ratio normalization and encode packaging
 *   - Governed audio alignment and mix
 *   - Thumbnail, duration, and delivery validation
 *
 * FFmpeg is expressly prohibited from creating visual effects, LUTs, grades,
 * simulated camera motion, image animation, captions, overlays, transitions,
 * speed ramps, freezes, light leaks, glitches, or creative transformations.
 * CreatorVault creative transformation must use an approved elite creation lane.
 *
 * Jobs run async; status is tracked in-memory + on disk so the editor can poll.
 * ============================================================================
 */
import { spawn, execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { randomUUID } from "crypto";
import { assertRenderAllowed, resolveOwnedRenderSource } from "./bodyCinemaCreatorAttestationService";

// ─── Storage paths ──────────────────────────────────────────────────────────
const PUBLIC_ROOT = "/root/uploads"; // served at /uploads
const RENDER_DIR = path.join(PUBLIC_ROOT, "renders");
const WORK_ROOT = "/tmp/vaultx-render";
const PUBLIC_BASE = (process.env.PUBLIC_APP_URL || "https://creatorvault.live").replace(/\/$/, "");
const FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf";

// ─── Types ────────────────────────────────────────────────────────────────────
export interface RenderClip {
  src: string;            // public URL or local path
  trimStart?: number;     // seconds into the source to start
  trimEnd?: number;       // seconds into the source to end
  type?: "video" | "image";
  speed?: number;         // playback speed: 0.25 = slow-mo, 2.0 = fast, 1.0 = normal
  focus?: string;         // per-clip body focus (overrides global)
  colorGrade?: string;    // per-clip color grade (overrides global)
  caption?: string;       // per-clip caption text
  captionStyle?: string;  // per-clip caption style
  transition?: string;    // transition INTO this clip: "fade" | "flash" | "dissolve" | "none"
  punch?: boolean;
  lightLeak?: boolean;
  flashIn?: boolean;
  glitch?: boolean;
  /** Source-preserving camera simulation for video clips. */
  videoMotion?: "none" | "push_in" | "pull_out" | "drift_left" | "rise" | "peek";
  /** Deliberate temporal hold for a pose payoff or interruption. */
  holdFinalFrameSeconds?: number;
  /** A restrained mirrored luminance echo for shape-led treatments. */
  shadowEcho?: boolean;
}

export interface TextOverlay {
  text: string;
  x?: number;   // 0..1 fraction of width (default 0.5 = center)
  y?: number;   // 0..1 fraction of height (default 0.75)
  fontSize?: number; // 0..1 fraction of width (default 0.05)
  color?: string;    // hex color (default white)
  startTime?: number; // seconds
  endTime?: number;   // seconds
}

export interface AudioMixPlan {
  targetLufs: number;
  preserveSourceAudio: boolean;
  sourceGainDb: number;
  musicGainDb: number;
  duckingWindows: Array<{ startMs: number; endMs: number; reductionDb: number }>;
  fadeInMs: number;
  fadeOutMs: number;
}

export interface RenderRequest {
  clips: RenderClip[];
  aspect?: "9:16" | "16:9" | "1:1";
  colorGrade?: string;    // preset id (see COLOR_GRADES)
  motion?: string;        // motion preset id (see MOTION_PRESETS) — for image clips
  focus?: string;         // body focus framing (see FOCUS_PRESETS)
  captionText?: string;   // hook/caption to burn in
  captionStyle?: "bold_center" | "lower_third" | "minimal_top";
  musicUrl?: string;      // optional background music
  musicVolume?: number;   // 0..1 (legacy flat gain)
  audioMixPlan?: AudioMixPlan; // Canonical governed audio mix
  watermarkText?: string;
  fadeInOut?: boolean;
  durationCap?: number;   // hard cap on total output seconds
  transitions?: boolean;  // add xfade transitions between clips
  textOverlays?: TextOverlay[]; // additional text/sticker layers
  animatedCaptions?: boolean;   // animate caption (fade-in + drift)
  chromaAberration?: boolean;
  lightLeaks?: boolean;
  letterbox?: boolean;
  glitch?: boolean;
  polish?: boolean;
  technicalLift?: "balanced" | "noir_safe" | "showcase_crisp";
}

// ─── Body-focus framing presets ───────────────────────────────────────────────
// After the clip is fit to the output frame (WxH), a focus crop re-frames onto a
// body region by scaling up and panning to a normalized center, then re-fitting.
// cx/cy are the focal center as a fraction of the frame (0..1). zoom>1 tightens.
export const FOCUS_PRESETS: Record<string, { label: string; emoji: string; cx: number; cy: number; zoom: number }> = {
  none: { label: "Source framing", emoji: "🧍", cx: 0.5, cy: 0.5, zoom: 1.0 },
};

function focusFilter(focus: string, W: number, H: number): string {
  const f = FOCUS_PRESETS[focus];
  if (!f || f.zoom <= 1.01) return "";
  // crop a tighter region centered on (cx,cy), then scale back up to WxH.
  // Origin is clamped in JS to guaranteed-valid even integers.
  const cw = Math.round((W / f.zoom) / 2) * 2;
  const ch = Math.round((H / f.zoom) / 2) * 2;
  let x = Math.round(f.cx * W - cw / 2);
  let y = Math.round(f.cy * H - ch / 2);
  x = Math.max(0, Math.min(x, W - cw));
  y = Math.max(0, Math.min(y, H - ch));
  return `crop=${cw}:${ch}:${x}:${y},scale=${W}:${H}`;
}

/**
 * Motion is applied after framing and before grade. These crop expressions use
 * the actual clip time, so the source remains continuous rather than being
 * converted into a still-image zoompan effect.
 */
function videoMotionFilter(mode: NonNullable<RenderClip["videoMotion"]>, W: number, H: number): string {
  // FFmpeg evaluates crop width/height during graph setup. Keep dimensions fixed
  // and animate only the crop origin per source frame, preserving real motion.
  const crop = (scale: number, x: string, y: string) => {
    const cw = Math.floor((W * scale) / 2) * 2;
    const ch = Math.floor((H * scale) / 2) * 2;
    return `crop=${cw}:${ch}:x='${x}':y='${y}',scale=${W}:${H}:flags=lanczos`;
  };
  if (mode === "push_in") return crop(0.90, "(iw-ow)/2", "(ih-oh)*max(0,0.60-min(0.60,t/3.0))");
  if (mode === "pull_out") return crop(0.96, "(iw-ow)/2", "(ih-oh)*min(0.38,t/3.0)");
  if (mode === "drift_left") return crop(0.90, "(iw-ow)*(1-min(1,t/2.4))", "(ih-oh)/2");
  if (mode === "rise") return crop(0.92, "(iw-ow)/2", "(ih-oh)*(1-min(1,t/2.2))");
  if (mode === "peek") return crop(0.86, "(iw-ow)*min(0.68,max(0,(t-0.18)/0.42))", "(ih-oh)/2");
  return "";
}

function shadowEchoFilter(): string {
  // Keep the graph valid for -vf while making the subject edge read as a
  // graphic, low-saturation luminance shape rather than a cosmetic recolor.
  return "eq=contrast=1.12:saturation=0.42:brightness=-0.01,vignette=PI/3";
}

export interface RenderJob {
  id: string;
  status: "queued" | "processing" | "succeeded" | "failed";
  progress: number;
  outputUrl?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Cinematic FX Helpers ─────────────────────────────────────────────────────
const CHROMA_ABERRATION = "split=3[r][g][b];[r]lutrgb=r=val:g=0:b=0[rv];[g]lutrgb=r=0:g=val:b=0[gv];[b]lutrgb=r=0:g=0:b=val[bv];[rv]pad=iw+8:ih:4:0[rp];[gv]pad=iw+8:ih:0:0[gp];[bv]pad=iw+8:ih:8:0[bp];[rp][gp]blend=all_mode=addition[rg];[rg][bp]blend=all_mode=addition,crop=iw-8:ih:4:0";
const LIGHT_LEAK = "eq=brightness=0.035:saturation=1.08:gamma=1.01";
// A more controlled glitch that doesn't completely blur out the frame
const GLITCH = "colorchannelmixer=rr=1:rg=0:rb=0:gr=0:gg=1:gb=0:br=0:bg=0:bb=1,noise=alls=10:allf=t";
const POLISH = "eq=contrast=1.025:saturation=1.02,unsharp=5:5:0.55:5:5:0.0,noise=alls=3:allf=t+u";
const TECHNICAL_LIFT: Record<NonNullable<RenderRequest["technicalLift"]>, string> = {
  balanced: "eq=brightness=0.12:gamma=1.55:contrast=1.025:saturation=1.04,unsharp=7:7:1.35:7:7:0.0",
  noir_safe: "eq=brightness=0.135:gamma=1.62:contrast=1.02:saturation=0.98,unsharp=7:7:1.28:7:7:0.0",
  // Reserved for proven showcase sources: reduce only the finest sensor noise,
  // retain skin and fabric texture, then restore real edge definition.
  showcase_crisp: "hqdn3d=0.45:0.45:4:4,eq=brightness=0.08:gamma=1.32:contrast=1.035:saturation=1.025,unsharp=7:7:1.72:7:7:0.0",
};

function letterboxFilter(H: number): string {
  const barH = Math.round(H * 0.105);
  return `drawbox=x=0:y=0:w=iw:h=${barH}:color=black:t=fill,drawbox=x=0:y=ih-${barH}:w=iw:h=${barH}:color=black:t=fill`;
}

// ─── Color grade presets (real ffmpeg filter chains) ──────────────────────────
// Each returns a filter string applied to the video stream.
export const COLOR_GRADES: Record<string, { label: string; filter: string }> = {
  none: { label: "Natural source", filter: "" },
};

// FFmpeg may not animate still imagery or simulate camera movement.
export const MOTION_PRESETS: Record<string, { label: string; expr: (durSec: number, fps: number) => string }> = {
  none: { label: "Source motion only", expr: () => "" },
};

const ASPECT_DIMS: Record<string, { w: number; h: number }> = {
  "9:16": { w: 1080, h: 1920 },
  "16:9": { w: 1920, h: 1080 },
  "1:1":  { w: 1080, h: 1080 },
};

// ─── Job registry (in-memory + disk) ──────────────────────────────────────────
const jobs = new Map<string, RenderJob>();
const JOBS_FILE = path.join(PUBLIC_ROOT, "render-jobs.json");

function persistJobs() {
  try {
    if (!fs.existsSync(PUBLIC_ROOT)) fs.mkdirSync(PUBLIC_ROOT, { recursive: true });
    fs.writeFileSync(JOBS_FILE, JSON.stringify(Array.from(jobs.values()).slice(-200)));
  } catch { /* ignore */ }
}
function loadJobs() {
  try {
    if (fs.existsSync(JOBS_FILE)) {
      for (const j of JSON.parse(fs.readFileSync(JOBS_FILE, "utf-8"))) jobs.set(j.id, j);
    }
  } catch { /* ignore */ }
}
loadJobs();

export function getRenderJob(id: string): RenderJob | undefined {
  return jobs.get(id);
}

function update(job: RenderJob, patch: Partial<RenderJob>) {
  Object.assign(job, patch, { updatedAt: new Date().toISOString() });
  jobs.set(job.id, job);
  persistJobs();
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function isImage(src: string): boolean {
  return /\.(jpg|jpeg|png|webp|gif|bmp)(\?|$)/i.test(src);
}

async function fetchToLocal(src: string, dest: string): Promise<void> {
  // Local path passthrough
  if (src.startsWith("/")) { fs.copyFileSync(src, dest); return; }
  // /uploads/* -> map to disk to avoid network round-trip
  const m = src.match(/\/uploads\/(.+)$/);
  if (m) {
    const local = path.join(PUBLIC_ROOT, decodeURIComponent(m[1]));
    if (fs.existsSync(local)) { fs.copyFileSync(local, dest); return; }
  }
  const resp = await fetch(src);
  if (!resp.ok) throw new Error(`Fetch failed ${resp.status} for ${src}`);
  fs.writeFileSync(dest, Buffer.from(await resp.arrayBuffer()));
}

function assertTechnicalOnlyRequest(req: RenderRequest): void {
  const prohibited: string[] = [];
  if ((req.colorGrade || "none") !== "none") prohibited.push("color grade");
  if ((req.motion || "none") !== "none") prohibited.push("image motion");
  if ((req.focus || "none") !== "none") prohibited.push("reframing");
  if (req.captionText || req.watermarkText || (req.textOverlays?.length || 0) > 0 || req.animatedCaptions) prohibited.push("text overlay");
  if (req.fadeInOut || req.transitions || req.chromaAberration || req.lightLeaks || req.letterbox || req.glitch || req.polish || req.technicalLift) prohibited.push("visual effect");
  for (const clip of req.clips || []) {
    if ((clip.type || "video") === "image") prohibited.push("image animation");
    if ((clip.speed ?? 1) !== 1 || (clip.focus || "none") !== "none" || (clip.colorGrade || "none") !== "none" || clip.caption || clip.punch || clip.lightLeak || clip.flashIn || clip.glitch || (clip.videoMotion || "none") !== "none" || clip.holdFinalFrameSeconds || clip.shadowEcho) prohibited.push("per-clip creative processing");
  }
  if (prohibited.length) {
    throw new Error(`CreatorVault technical media lane refuses ${[...new Set(prohibited)].join(", ")}. Use an approved elite creation lane for creative transformation.`);
  }
}

function ff(args: string[], timeoutMs = 240000): Promise<void> {
  const joined = args.join(" ");
  const prohibitedFilter = /(zoompan|drawtext|colorbalance|\beq=|curves=|vignette|gblur|unsharp|noise=|lutrgb|colorchannelmixer|fade=t|tpad=|xfade=|crop=|setpts=|split=|blend=)/i.test(joined);
  if (prohibitedFilter) {
    return Promise.reject(new Error("CreatorVault policy blocks FFmpeg creative effects and filters. Use an approved elite creation lane."));
  }
  return new Promise((resolve, reject) => {
    const p = spawn("ffmpeg", ["-y", ...args]);
    let err = "";
    const timer = setTimeout(() => { p.kill("SIGKILL"); reject(new Error("ffmpeg timeout")); }, timeoutMs);
    p.stderr.on("data", d => { err += d.toString(); });
    p.on("close", code => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exit ${code}: ${err.slice(-600)}`));
    });
  });
}

function probeDuration(file: string): number {
  try {
    const out = execSync(`ffprobe -v quiet -show_entries format=duration -of csv=p=0 ${JSON.stringify(file)}`, { encoding: "utf8" });
    const d = parseFloat(out.trim());
    return Number.isFinite(d) && d > 0 ? d : 0;
  } catch { return 0; }
}

function escapeDrawText(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/:/g, "\\:").replace(/'/g, "\u2019").replace(/%/g, "\\%");
}

function captionFilter(text: string, style: string, W: number, H: number, animated = false): string {
  const safe = escapeDrawText(text.slice(0, 120));
  const fs = Math.round(W * 0.052);
  const alpha = animated ? ":alpha='if(lt(t,0.4),t/0.4,1)'" : "";
  const base = `drawtext=fontfile=${FONT}:text='${safe}':fontcolor=white:fontsize=${fs}:box=1:boxcolor=black@0.45:boxborderw=${Math.round(fs*0.35)}:shadowcolor=black@0.7:shadowx=2:shadowy=2${alpha}`;
  if (style === "minimal_top") return `${base}:x=(w-text_w)/2:y=h*0.08`;
  if (style === "lower_third")  return `${base}:x=(w-text_w)/2:y=h*0.80`;
  return `${base}:x=(w-text_w)/2:y=h*0.72`; // bold_center (default, lower-center)
}

function textOverlayFilter(overlay: TextOverlay, W: number, H: number): string {
  const safe = escapeDrawText(overlay.text.slice(0, 120));
  const fs = Math.round(W * (overlay.fontSize || 0.05));
  const cx = overlay.x != null ? overlay.x : 0.5;
  const cy = overlay.y != null ? overlay.y : 0.75;
  const color = overlay.color || "white";
  let timeExpr = "";
  if (overlay.startTime != null || overlay.endTime != null) {
    const st = overlay.startTime ?? 0;
    const et = overlay.endTime ?? 9999;
    timeExpr = `:enable='between(t,${st},${et})'`;
  }
  return `drawtext=fontfile=${FONT}:text='${safe}':fontcolor=${color}:fontsize=${fs}:x=(w-text_w)*${cx.toFixed(3)}:y=h*${cy.toFixed(3)}${timeExpr}`;
}

// ─── Main render ───────────────────────────────────────────────────────────────
// A caller's clip type or product label cannot prove that a source is not footage.
// Resolve every clip against the authenticated owner's ready Media Vault assets.
async function checkRenderSources(creatorId: number, sources: Array<{ url: string; id?: string }>): Promise<Array<{ url: string; id: string }>> {
  const checked: Array<{ url: string; id: string }> = [];
  for (const source of sources) {
    const id = await resolveOwnedRenderSource(creatorId, source.url);
    if (source.id !== undefined && source.id !== id) throw new Error("BODY_CINEMA_ATTESTATION_SOURCE_CHANGED");
    await assertRenderAllowed(id);
    checked.push({ url: source.url, id });
  }
  return checked;
}

export async function startRender(req: RenderRequest, creatorId: number): Promise<RenderJob> {
  // Retain an immutable snapshot across asynchronous admission and execution.
  const request = structuredClone(req);
  assertTechnicalOnlyRequest(request);
  if (!Array.isArray(request.clips) || !request.clips.length || request.clips.some(c => !c || typeof c.src !== "string" || !c.src)) {
    throw new Error("BODY_CINEMA_ATTESTATION_SOURCE_UNAVAILABLE");
  }
  const sourceUrls = [...new Set(request.clips.map(c => c.src))];
  const sources = await checkRenderSources(creatorId, sourceUrls.map(url => ({ url })));
  const job: RenderJob = {
    id: randomUUID(),
    status: "queued",
    progress: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  jobs.set(job.id, job);
  persistJobs();
  // Run async — don't block the request
  runRender(job, request, creatorId, sources).catch(e => update(job, { status: "failed", error: String(e?.message || e) }));
  return job;
}

async function runRender(job: RenderJob, req: RenderRequest, creatorId: number, sources: Array<{ url: string; id: string }>): Promise<void> {
  // Recheck all sources before any source is accessed; revocation after queueing wins.
  await checkRenderSources(creatorId, sources);
  update(job, { status: "processing", progress: 5 });

  const aspect = req.aspect || "9:16";
  const { w: W, h: H } = ASPECT_DIMS[aspect] || ASPECT_DIMS["9:16"];
  const fps = 30;
  const workDir = path.join(WORK_ROOT, job.id);
  fs.mkdirSync(workDir, { recursive: true });
  if (!fs.existsSync(RENDER_DIR)) fs.mkdirSync(RENDER_DIR, { recursive: true });

  try {
    const clips = (req.clips || []).filter(c => c && c.src);
    if (clips.length === 0) throw new Error("No clips to render");

    const grade = COLOR_GRADES[req.colorGrade || "none"]?.filter || "";
    const normalizedParts: string[] = [];

    // 1. Normalize each clip: fetch, trim, scale/pad to aspect, color grade, motion
    for (let i = 0; i < clips.length; i++) {
      const clip = clips[i];
      const source = sources.find(item => item.url === clip.src);
      if (!source) throw new Error("BODY_CINEMA_ATTESTATION_SOURCE_CHANGED");
      await checkRenderSources(creatorId, [source]);
      const ext = isImage(clip.src) ? ".img" : ".mp4";
      const localSrc = path.join(workDir, `src-${i}${ext}`);
      await fetchToLocal(clip.src, localSrc);

      const outPart = path.join(workDir, `part-${i}.mp4`);
      const isImg = isImage(clip.src) || clip.type === "image";

      // Build the video filter chain
      const fitChain = `scale=${W}:${H}:force_original_aspect_ratio=decrease:flags=lanczos,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1,fps=${fps}`;
      const focus = focusFilter(req.focus || "none", W, H);
      const filters: string[] = [];

      if (isImg) {
        const dur = Math.max(2, Math.min(8, clip.trimEnd && clip.trimStart != null ? (clip.trimEnd - clip.trimStart) : 5));
        const motion = MOTION_PRESETS[req.motion || "slow_push"]?.expr(dur, fps) || "";
        // For images: zoompan first (outputs WxH), then focus crop, then grade
        if (motion) filters.push(motion);
        else filters.push(fitChain);
        if (focus) filters.push(focus);
        if (grade) filters.push(grade);
        if (req.technicalLift) filters.push(TECHNICAL_LIFT[req.technicalLift]);
        const vf = filters.join(",");
        await ff([
          "-loop", "1", "-t", String(dur), "-i", localSrc,
          "-f", "lavfi", "-t", String(dur), "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
          "-vf", vf, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", String(fps),
          "-c:a", "aac", "-shortest", outPart,
        ]);
      } else {
        const ss = clip.trimStart != null ? ["-ss", String(clip.trimStart)] : [];
        const dur = (clip.trimEnd != null && clip.trimStart != null) ? ["-t", String(Math.max(0.5, clip.trimEnd - clip.trimStart))] : [];
        // Per-clip focus and grade override global
        const clipFocus = focusFilter(clip.focus || req.focus || "none", W, H);
        const clipGrade = COLOR_GRADES[clip.colorGrade || req.colorGrade || "none"]?.filter || "";
        filters.push(fitChain);
        if (clipFocus) filters.push(clipFocus);
        const videoMotion = clip.videoMotion ? videoMotionFilter(clip.videoMotion, W, H) : "";
        if (videoMotion) filters.push(videoMotion);
        if (clipGrade) filters.push(clipGrade);
        if (req.technicalLift) filters.push(TECHNICAL_LIFT[req.technicalLift]);
        if (clip.shadowEcho) filters.push(shadowEchoFilter());
        // Per-clip speed ramp
        const speed = clip.speed != null ? Math.max(0.05, Math.min(32, clip.speed)) : 1.0;
        if (speed !== 1.0) {
          // Keep every source frame intact. Temporal averaging looked smooth on
          // paper but visibly softened bodies and created ghost contours in the
          // measured showcase proof; timing alone preserves natural detail.
          filters.push(`setpts=${(1/speed).toFixed(4)}*PTS`);
        }
        // Per-clip caption
        if (clip.caption) filters.push(captionFilter(clip.caption, clip.captionStyle || "lower_third", W, H, req.animatedCaptions));

        let punchFilter = "";
        if (clip.punch) {
          // Preserve the underlying video frames. Zoompan turns video into a still-frame hold,
          // so an energy punch uses a subtle, rapid scale bump and contrast lift.
          punchFilter = `scale=iw*1.05:ih*1.05,crop=${W}:${H},eq=contrast=1.05:saturation=1.05`;
          filters.push(punchFilter);
        }

        if (req.polish) filters.push(POLISH);
        if (clip.flashIn) filters.push(`fade=t=in:st=0:d=0.12:color=white`);
        if (clip.lightLeak) filters.push(LIGHT_LEAK);
        if (clip.glitch) filters.push(GLITCH);
        if (clip.holdFinalFrameSeconds && clip.holdFinalFrameSeconds > 0) {
          filters.push(`tpad=stop_mode=clone:stop_duration=${Math.min(1.5, clip.holdFinalFrameSeconds).toFixed(3)}`);
        }

        const vf = filters.join(",");
        const audioFilters = speed !== 1.0 ? ["-af", `atempo=${Math.max(0.5, Math.min(2.0, speed))}`] : ["-af", "aresample=44100"];
        // Keep trim controls as input options. When -t is an output option it
        // truncates a slow-motion setpts result back to the source duration.
        await ff([
          ...ss, ...dur, "-i", localSrc,
          "-vf", vf, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", String(fps),
          "-c:a", "aac", "-ar", "44100", "-ac", "2",
          ...audioFilters, outPart,
        ]);
      }
      normalizedParts.push(outPart);
      update(job, { progress: 5 + Math.round((i + 1) / clips.length * 50) });
    }

    // 2. Concat all normalized parts (with optional xfade transitions)
    let stitched = path.join(workDir, "stitched.mp4");
    if (normalizedParts.length === 1) {
      stitched = normalizedParts[0];
    } else if (req.transitions && normalizedParts.length > 1) {
      // xfade transitions between clips
      const XFADE_DUR = 0.25;
      const SAFE_MODES = ["fade", "fadeblack", "dissolve", "circleopen", "smoothleft"];
      let acc = normalizedParts[0];
      for (let i = 1; i < normalizedParts.length; i++) {
        const mode = SAFE_MODES[(i - 1) % SAFE_MODES.length];
        const accDur = probeDuration(acc) || 3;
        const xf = Math.max(0.1, Math.min(XFADE_DUR, accDur - 0.15));
        const offset = Math.max(0.05, accDur - xf);
        const out = path.join(workDir, `xf-${i}.mp4`);
        try {
          await ff([
            "-i", acc, "-i", normalizedParts[i],
            "-filter_complex", `[0:v][1:v]xfade=transition=${mode}:duration=${xf.toFixed(3)}:offset=${offset.toFixed(3)}[v];[0:a][1:a]acrossfade=d=${xf.toFixed(3)}[a]`,
            "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", String(fps), "-c:a", "aac", "-ar", "44100", out,
          ]);
          acc = out;
        } catch {
          // fallback: hard concat this pair
          const lf = path.join(workDir, `cc-${i}.txt`);
          fs.writeFileSync(lf, [`file '${acc}'`, `file '${normalizedParts[i]}'`].join("\n"));
          const out2 = path.join(workDir, `cc-${i}.mp4`);
          await ff(["-f", "concat", "-safe", "0", "-i", lf, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", String(fps), "-c:a", "aac", "-ar", "44100", out2]);
          acc = out2;
        }
      }
      stitched = acc;
    } else {
      const listFile = path.join(workDir, "concat.txt");
      fs.writeFileSync(listFile, normalizedParts.map(p => `file '${p}'`).join("\n"));
      await ff(["-f", "concat", "-safe", "0", "-i", listFile, "-c", "copy", stitched]);
    }
    update(job, { progress: 62 });

    // 3. Post chain: caption, watermark, fade
    let current = stitched;
    const totalDur = probeDuration(stitched);
    const postFilters: string[] = [];
    if (req.captionText) postFilters.push(captionFilter(req.captionText, req.captionStyle || "bold_center", W, H, req.animatedCaptions));
    // Additional text/sticker overlays
    if (req.textOverlays && req.textOverlays.length > 0) {
      for (const overlay of req.textOverlays) {
        postFilters.push(textOverlayFilter(overlay, W, H));
      }
    }
    if (req.watermarkText) {
      const wm = escapeDrawText(req.watermarkText.slice(0, 40));
      // Moved down slightly and increased opacity for better visibility against bright backgrounds
      postFilters.push(`drawtext=fontfile=${FONT}:text='${wm}':fontcolor=white@0.9:fontsize=${Math.round(W*0.036)}:x=w-text_w-${Math.round(W*0.04)}:y=${Math.round(H*0.08)}:box=1:boxcolor=black@0.3:boxborderw=4`);
    }
    if (req.fadeInOut) {
      if (totalDur > 4) {
        postFilters.push(`fade=t=in:st=0:d=0.3,fade=t=out:st=${(totalDur - 0.4).toFixed(2)}:d=0.4`);
      } else {
        postFilters.push(`fade=t=in:st=0:d=0.2`); // Only fade in for very short trailers to avoid killing the climax
      }
    }
    if (req.letterbox) postFilters.push(letterboxFilter(H));
    if (req.chromaAberration) postFilters.push(CHROMA_ABERRATION);
    if (postFilters.length) {
      const out = path.join(workDir, "posted.mp4");
      await ff(["-i", current, "-vf", postFilters.join(","), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "copy", out]);
      current = out;
    }
    update(job, { progress: 78 });

    // 4. Music mix (duck original audio under music)
    if (req.musicUrl) {
      try {
        const musicLocal = path.join(workDir, "music.mp3");
        await fetchToLocal(req.musicUrl, musicLocal);
        const out = path.join(workDir, "music.mp4");
        if (req.audioMixPlan) {
          const plan = req.audioMixPlan;
          const sourceVol = plan.preserveSourceAudio ? Math.pow(10, plan.sourceGainDb / 20) : 0;
          const musicVol = Math.pow(10, plan.musicGainDb / 20);
          const duckingFilters = plan.duckingWindows.map(w => {
            const reduction = Math.pow(10, w.reductionDb / 20);
            return `volume='if(between(t,${w.startMs / 1000},${w.endMs / 1000}),${reduction},1)':eval=frame`;
          });
          const duckingChain = duckingFilters.length ? duckingFilters.join(",") : "anull";
          const fadeChain = `afade=t=in:st=0:d=${plan.fadeInMs / 1000},afade=t=out:st=${Math.max(0, totalDur - plan.fadeOutMs / 1000).toFixed(2)}:d=${plan.fadeOutMs / 1000}`;
          await ff([
            "-i", current, "-stream_loop", "-1", "-i", musicLocal,
            "-filter_complex", `[0:a]volume=${sourceVol}[s];[1:a]volume=${musicVol},${duckingChain},${fadeChain}[m];[s][m]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=${plan.targetLufs}:TP=-1.5:LRA=11[a]`,
            "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-shortest", out,
          ]);
        } else {
          const vol = req.musicVolume != null ? Math.max(0, Math.min(1, req.musicVolume)) : 0.5;
          await ff([
            "-i", current, "-stream_loop", "-1", "-i", musicLocal,
            "-filter_complex", `[1:a]volume=${vol}[m];[0:a][m]amix=inputs=2:duration=first:dropout_transition=2[a]`,
            "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-shortest", out,
          ]);
        }
        current = out;
      } catch { /* music optional — skip on failure */ }
    }
    update(job, { progress: 90 });

    // 5. Finalize to public storage
    const finalName = `vaultx-edit-${job.id}.mp4`;
    const finalDir = path.join(RENDER_DIR, job.id);
    fs.mkdirSync(finalDir, { recursive: true });
    const finalPath = path.join(finalDir, finalName);
    await ff(["-i", current, "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-movflags", "+faststart", finalPath]);

    const outputUrl = `${PUBLIC_BASE}/uploads/renders/${job.id}/${finalName}`;
    update(job, { status: "succeeded", progress: 100, outputUrl });

    // Cleanup work dir
    try { execSync(`rm -rf ${JSON.stringify(workDir)}`); } catch { /* ignore */ }
  } catch (e: any) {
    update(job, { status: "failed", error: String(e?.message || e) });
    try { execSync(`rm -rf ${JSON.stringify(workDir)}`); } catch { /* ignore */ }
  }
}
