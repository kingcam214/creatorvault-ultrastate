import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { ownerProcedure, router } from "../_core/trpc";
import { AttestationError, getBodyCinemaCreatorAttestationService } from "../services/bodyCinemaCreatorAttestationService";

export const bodyCinemaAttestationRouter = router({
  uncovered: ownerProcedure.input(z.object({
    offset: z.number().int().min(0).max(10_000_000).default(0),
    limit: z.number().int().min(1).max(100).default(20),
  }).default({ offset: 0, limit: 20 })).query(async ({ ctx, input }) => {
    try {
      return await (await getBodyCinemaCreatorAttestationService()).listUncovered(Number(ctx.user.id), input.offset, input.limit);
    } catch (error) {
      if (error instanceof AttestationError && error.code === "FORBIDDEN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "BODY_CINEMA_ATTESTATION_FORBIDDEN" });
      }
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "BODY_CINEMA_ATTESTATION_QUERY_UNAVAILABLE" });
    }
  }),
});
