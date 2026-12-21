import { assertRenderAllowed, resolveOwnedRenderSource } from "./bodyCinemaCreatorAttestationService";
import { startRender, type RenderRequest } from "./realRenderEngine";

/** This wrapper guards only this Body Cinema call site, not generic render callers. */
export async function startGuardedBodyCinemaRender(input: {
  creatorId: number;
  sourceUrl: string;
  request: RenderRequest;
}) {
  if (!input.request.clips.length || input.request.clips.some(clip => clip.src !== input.sourceUrl)) {
    throw new Error("BODY_CINEMA_RENDER_SOURCE_MISMATCH");
  }
  const sourceId = await resolveOwnedRenderSource(input.creatorId, input.sourceUrl);
  await assertRenderAllowed(sourceId);
  return startRender(input.request, async () => {
    if (await resolveOwnedRenderSource(input.creatorId, input.sourceUrl) !== sourceId) {
      throw new Error("BODY_CINEMA_ATTESTATION_SOURCE_CHANGED");
    }
    await assertRenderAllowed(sourceId);
  });
}
