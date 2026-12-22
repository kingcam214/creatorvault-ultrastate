// Dedicated clone-only Wan jobs share a provider/model/mode with the historical
// Body Cinema pilot, but their server-assigned contract marks them separately.
// Body Cinema's public governed-draft routes always add their evidence marker
// after user metadata; a creator-supplied tool name must not override it.
export function isBodyCinemaGovernedRender(input: {
  tool: unknown;
  mode: string;
  legacyBodyCinemaPilot: boolean;
  provider: string;
  evidenceId: unknown;
  providerContract: unknown;
  cloneOnly: unknown;
  bodyCinemaExcluded: unknown;
  directorRequestId: unknown;
}): boolean {
  if (input.provider === "replicate" && input.legacyBodyCinemaPilot &&
      input.providerContract === "replicate_wan_2_7_videoedit_kingcam_clone_source_video" &&
      input.cloneOnly === true && input.bodyCinemaExcluded === true) return false;
  if (input.tool === "body_cinema" || input.mode === "body-cinema-pre-provider-proof") return true;
  // Topaz's server-only Creation Director producer can stage other tools using
  // Body Cinema evidence. Public Body Cinema draft routes cannot choose Topaz.
  if (input.provider === "topaz" && input.legacyBodyCinemaPilot &&
      typeof input.tool === "string" && input.tool !== "" &&
      typeof input.directorRequestId === "string" && input.directorRequestId !== "") return false;
  if (typeof input.evidenceId === "string" && input.evidenceId !== "") return true;
  return input.legacyBodyCinemaPilot;
}
