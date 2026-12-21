import { startRender, type RenderRequest } from "./realRenderEngine";

/** Retain the Body Cinema source constraint; the engine enforces the shared gate. */
export async function startGuardedBodyCinemaRender(input: {
  creatorId: number;
  sourceUrl: string;
  request: RenderRequest;
}) {
  if (!input.request.clips.length || input.request.clips.some(clip => clip.src !== input.sourceUrl)) {
    throw new Error("BODY_CINEMA_RENDER_SOURCE_MISMATCH");
  }
  return startRender(input.request, input.creatorId);
}
