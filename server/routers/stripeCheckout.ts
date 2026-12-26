import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { stripe } from "../_core/stripe";
import { db } from "../db";
import { subscriptionTiers } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { CREATOR_NET_PAYOUT_RULE } from "../services/stripeCreatorPayouts";

const VAULTX_PUBLIC_OFFERS: Record<string, {
  name: string;
  description: string;
  amountCents: number;
  productRef: string;
}> = {
  "body-cinema": {
    name: "VaultX Body Cinema Revenue Kit",
    description: "Production VaultX offer for premium creator media packaging, buyer checkout, and revenue attribution.",
    amountCents: 9700,
    productRef: "vaultx:body-cinema",
  },
};

export const stripeCheckoutRouter = router({
  /**
   * Public real-money VaultX offer checkout.
   *
   * This is intentionally payment-only and unauthenticated so buyer traffic can
   * enter from public outreach links. Fulfillment/crediting is handled by the
   * existing Stripe webhook using explicit metadata; this procedure never
   * grants access or reports revenue without Stripe confirming payment.
   */
  createVaultXOfferCheckout: publicProcedure
    .input(z.object({
      offer: z.string().min(1),
      price: z.number().int().positive().optional(),
      ref: z.string().max(80).optional(),
    }))
    .mutation(async ({ input }) => {
      const offer = VAULTX_PUBLIC_OFFERS[input.offer];
      if (!offer) {
        throw new Error("VaultX offer not found");
      }

      if (input.price && input.price * 100 !== offer.amountCents) {
        throw new Error("VaultX offer price mismatch");
      }

      const appUrl = process.env.VITE_APP_URL || process.env.APP_URL || "https://creatorvault.live";
      if (!stripe) throw new Error("Stripe is not configured");
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: offer.name,
                description: offer.description,
              },
              unit_amount: offer.amountCents,
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${appUrl}/vault-x?offer=${encodeURIComponent(input.offer)}&paid=1&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${appUrl}/vault-x?offer=${encodeURIComponent(input.offer)}&price=${offer.amountCents / 100}&ref=${encodeURIComponent(input.ref || "cancelled")}`,
        metadata: {
          type: "ai_agent_challenge_purchase",
          challengeRevenueEligible: "true",
          challengeId: "active",
          offerSlug: input.offer,
          productRef: offer.productRef,
          source: "vaultx_public_offer",
          ref: input.ref || "direct",
        },
      });

      if (!session.url) {
        throw new Error("Stripe did not return a checkout URL");
      }

      return {
        sessionId: session.id,
        url: session.url,
        amountCents: offer.amountCents,
        offer: input.offer,
      };
    }),
  /**
   * Create Stripe Checkout Session for subscription
   */
  createCheckoutSession: protectedProcedure
    .input(
      z.object({
        tierId: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Get tier details
      const [tier] = await db.select().from(subscriptionTiers).where(eq(subscriptionTiers.id, input.tierId));

      if (!tier) {
        throw new Error("Tier not found");
      }

      if (!stripe) throw new Error("Stripe is not configured");
      const metadata = {
        tierId: String(tier.id), creatorId: String(tier.creatorId),
        fanId: String(ctx.user.id), payoutRule: CREATOR_NET_PAYOUT_RULE,
      };
      const appUrl = process.env.VITE_APP_URL || process.env.APP_URL || "https://creatorvault.live";
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: tier.name,
                description: tier.description || "Subscription tier",
              },
              unit_amount: tier.priceInCents,
              recurring: {
                interval: tier.billingInterval === "yearly" ? "year" : "month",
              },
            },
            quantity: 1,
          },
        ],
        mode: "subscription",
        success_url: `${appUrl}/subscription-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${appUrl}/subscribe/${tier.creatorId}`,
        metadata,
        subscription_data: { metadata },
      });

      return {
        sessionId: session.id,
        url: session.url,
      };
    }),
  /** Read-only payment confirmation; never grants access or changes payment records. */
  getCheckoutSessionStatus: protectedProcedure
    .input(z.object({ sessionId: z.string().max(255).regex(/^cs_(?:test_|live_)?[A-Za-z0-9]+$/) }))
    .query(async ({ ctx, input }) => {
      if (!stripe) {
        throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Payment verification is unavailable." });
      }
      let session;
      try {
        session = await stripe.checkout.sessions.retrieve(input.sessionId);
      } catch {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Payment could not be verified. Please try again later." });
      }
      const creatorId = Number(session.metadata?.creatorId);
      const tierId = Number(session.metadata?.tierId);
      if (session.mode !== "subscription" || session.metadata?.fanId !== String(ctx.user.id)
        || !Number.isSafeInteger(creatorId) || creatorId <= 0
        || !Number.isSafeInteger(tierId) || tierId <= 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Checkout not found for your account." });
      }
      return {
        paymentConfirmed: session.status === "complete" && session.payment_status === "paid",
        creatorId,
      };
    }),
});
