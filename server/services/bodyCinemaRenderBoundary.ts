import { startRender, type RenderRequest } from "./realRenderEngine";
import { assertRenderAllowed, auditDeniedRenderAttempt, resolveOwnedRenderSource } from "./bodyCinemaCreatorAttestationService";
import { captureBodyCinemaSource } from "./bodyCinemaSourceTrace";

/** Only Body Cinema uses this wrapper; the generic editor and trailer engine remain unchanged. */
export async function startGuardedBodyCinemaRender(input: { creatorId: number; sourceUrl: string; request: RenderRequest }) {
  if (!input.request.clips.length || input.request.clips.some(clip => clip.src !== input.sourceUrl)) {
    await auditDeniedRenderAttempt();
    throw new Error("BODY_CINEMA_RENDER_SOURCE_MISMATCH");
  }
  const sourceId = await resolveOwnedRenderSource(input.creatorId, input.sourceUrl);
  await assertRenderAllowed(sourceId);
  const snapshot = await captureBodyCinemaSource(input.sourceUrl, input.request.clips.length);
  try {
    const request: RenderRequest = {
      ...input.request,
      clips: input.request.clips.map(clip => ({ ...clip, src: snapshot.path })),
    };
    // startRender maintains and persists this same mutable job object as it
    // progresses; its next update persists the hash alongside the job status.
    const job = Object.assign(startRender(request), { sourceSha256: snapshot.sourceSha256 });
    const cleanup = setInterval(() => {
      if (job.status !== "succeeded" && job.status !== "failed") return;
      clearInterval(cleanup);
      void snapshot.close().catch(() => undefined);
    }, 1000);
    cleanup.unref();
    return job;
  } catch (error) {
    await snapshot.close();
    throw error;
  }
}
