import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@shared": fileURLToPath(new URL("./shared", import.meta.url)) } },
  test: {
    environment: "node",
    include: ["server/services/bodyCinemaCreatorAttestationService.test.ts", "server/routers/bodyCinemaAttestationAdminRouter.test.ts", "server/services/bodyCinemaHdOwnerBoundary.test.ts", "server/services/bodyCinemaRenderBoundary.test.ts", "server/services/realRenderEngineOwnerBoundary.test.ts", "server/services/bodyCinemaOwnerRenderBoundary.ast.test.ts"],
    pool: "forks",
    minWorkers: 1,
    maxWorkers: 1,
  },
});
