import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  startRender: vi.fn(() => ({ id: "synthetic-job", status: "queued" })),
  startTrailer: vi.fn(() => ({ id: "synthetic-trailer", status: "queued" })),
  execute: vi.fn(async () => [[{ scenes_json: "[]", hooks: "[]" }]]),
}));
vi.mock("../services/realRenderEngine.js", () => ({
  startRender: mocks.startRender, getRenderJob: vi.fn(), COLOR_GRADES: {}, MOTION_PRESETS: {}, FOCUS_PRESETS: {},
}));
vi.mock("../services/trailerEngine.js", () => ({ startTrailer: mocks.startTrailer, getTrailerJob: vi.fn() }));
vi.mock("../db", () => ({ db: { execute: mocks.execute } }));
vi.mock("../services/cinematicPacingEngine.js", () => ({ buildCinematicPacingPlan: () => ({ scenes: [{ durationSeconds: 2, role: "hook", transitionEnergy: 0 }] }) }));
vi.mock("../services/audioIntelligenceService.js", () => ({
  getCanonicalAudioAsset: vi.fn(async () => ({ assetUrl: "https://example.invalid/music" })),
  getAudioAnalysis: vi.fn(async () => ({ analysisStatus: "ready", bpm: 120 })), assertAudioRights: vi.fn(),
}));
vi.mock("../services/creationDirector", () => ({ buildCreationCapabilities: vi.fn(), prepareCreationPlan: vi.fn(), toCreatorFacingCreationPlan: vi.fn() }));
vi.mock("../services/audioTimelinePlanner.js", () => ({ buildAudioDirectedTimeline: vi.fn(), toMediaOSManifest: vi.fn() }));
vi.mock("../services/creationProjectService.js", () => ({ getCreationProject: vi.fn(), updateCreationProjectLinks: vi.fn() }));

import { realEditorRouter } from "./realEditorRouter";
import { trailerRouter } from "./trailerRouter";
const caller = { user: { id: 1, role: "creator" } } as any;
const clips = [{ src: "https://example.invalid/unregistered-synthetic.mp4" }];

describe("main baseline: generic unregistered source", () => {
  beforeEach(() => vi.clearAllMocks());
  it("passes an unregistered clip to the mocked editor renderer", async () => {
    await expect(realEditorRouter.createCaller(caller).render({ clips })).resolves.toEqual({ jobId: "synthetic-job", status: "queued" });
    expect(mocks.startRender).toHaveBeenCalledOnce();
    expect(mocks.startRender.mock.calls[0][0]).toMatchObject({ clips });
  });
  it("blocks the original trailer before either renderer", async () => {
    await expect(trailerRouter.createCaller(caller).build({ clips })).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
    expect(mocks.startRender).not.toHaveBeenCalled();
    expect(mocks.startTrailer).not.toHaveBeenCalled();
  });
  it("blocks both ordinary and directed template trailer rendering", async () => {
    const trailer = trailerRouter.createCaller(caller);
    await expect(trailer.buildFromTemplate({ templateId: "ppv-tease", clips })).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
    await expect(trailer.buildFromTemplate({ templateId: "ppv-tease", clips, trailerProjectId: "00000000-0000-4000-8000-000000000001", audioAssetId: "00000000-0000-4000-8000-000000000002" })).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
    expect(mocks.startRender).not.toHaveBeenCalled();
    expect(mocks.startTrailer).not.toHaveBeenCalled();
  });
});
