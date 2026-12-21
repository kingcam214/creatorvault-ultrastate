import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { adminProcedure, router } from "../_core/trpc";
import { AttestationError, getBodyCinemaCreatorAttestationService } from "../services/bodyCinemaCreatorAttestationService";

const tokens = z.array(z.string().min(1).max(320)).min(1).max(500);
async function run<T>(fn: () => Promise<T>): Promise<T> {
  try { return await fn(); }
  catch (error) {
    // Never expose database errors, inputs, URLs, or account data in error messages.
    if (error instanceof AttestationError && error.code === "FORBIDDEN") throw new TRPCError({ code: "FORBIDDEN", message: "Administrator authorization is required." });
    if (error instanceof AttestationError && ["INVALID_INPUT", "INVALID_ID", "IDENTITY_NOT_UNIQUE_OR_NOT_CREATOR", "PREVIEW_CHANGED", "CONFIRMATION_REQUIRED", "NOT_ACTIVE", "INVALID_PAGE"].includes(error.code)) {
      throw new TRPCError({ code: "PRECONDITION_FAILED", message: `Attestation request rejected: ${error.code}.` });
    }
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Attestation operation unavailable." });
  }
}
export const bodyCinemaAttestationAdminRouter = router({
  uncovered: adminProcedure.input(z.object({ offset: z.number().int().min(0).max(10000000).default(0), limit: z.number().int().min(1).max(100).default(50) })).query(({ ctx, input }) => run(async () => (await getBodyCinemaCreatorAttestationService()).listUncovered(Number(ctx.user.id), input.offset, input.limit))),
  preview: adminProcedure.input(z.object({ tokens })).mutation(({ ctx, input }) => run(async () => (await getBodyCinemaCreatorAttestationService()).preview(Number(ctx.user.id), input.tokens))),
  grant: adminProcedure.input(z.object({ tokens, previewDigest: z.string().regex(/^[a-f0-9]{64}$/), confirmed: z.literal(true) })).mutation(({ ctx, input }) => run(async () => (await getBodyCinemaCreatorAttestationService()).grant(Number(ctx.user.id), input.tokens, input.previewDigest, input.confirmed))),
  revoke: adminProcedure.input(z.object({ creatorId: z.number().int().positive().max(2147483647) })).mutation(({ ctx, input }) => run(async () => (await getBodyCinemaCreatorAttestationService()).revoke(Number(ctx.user.id), input.creatorId))),
});
