/**
 * EMPIRE CHALLENGE PAYMENT HOOK
 *
 * Money-truth rule: challenge revenue is credited only from live-mode,
 * provider-confirmed payment evidence. Agent telemetry, manual notes,
 * checkout starts, projections, and test payments are not real revenue.
 */

import { createHash } from "node:crypto";
import { sql } from "drizzle-orm";
import * as db from "./db";

export type ChallengePaymentMode = "live" | "test" | "unknown";

export type ChallengePaymentProof = {
  mode: ChallengePaymentMode;
  provider: "stripe" | "telegram" | "marketplace" | "vaultlive" | "manual" | string;
  proofId: string;
  paymentObjectId: string;
  customerRef: string;
  productRef: string;
  channel: string;
  eventType?: string;
};

export type ChallengeCreditResult = {
  credited: boolean;
  reason?: string;
  challengeId?: number | string;
  amountDollars?: number;
  proofId?: string;
  // Only infrastructure/transaction failures are retryable; intentional refusals are not.
  retryable?: boolean;
};

function extractRows(result: any): any[] {
  // This hook uses Drizzle/mysql2, whose SELECT result is [rows, fields].
  // A malformed response is not evidence that no active challenge exists.
  if (Array.isArray(result) && Array.isArray(result[0])) return result[0];
  throw new Error("Unexpected challenge SELECT result");
}

function missingProofFields(proof?: Partial<ChallengePaymentProof>): string[] {
  const missing: string[] = [];
  if (!proof) return ["proof"];
  if (proof.mode !== "live") missing.push("live_mode");
  if (!proof.provider) missing.push("provider");
  if (!proof.proofId) missing.push("proof_id");
  if (!proof.paymentObjectId) missing.push("payment_object_id");
  if (!proof.customerRef) missing.push("customer_ref");
  if (!proof.productRef) missing.push("product_ref");
  if (!proof.channel) missing.push("channel");
  return missing;
}

function proofKey(proofId: string): string {
  return createHash("sha256").update(proofId, "utf8").digest("hex");
}

function buildRecordedDescription(description: string, proof: ChallengePaymentProof): string {
  const proofSummary = [
    `proof:${proof.proofId}`,
    `mode:${proof.mode}`,
    `provider:${proof.provider}`,
    `object:${proof.paymentObjectId}`,
    `customer:${proof.customerRef}`,
    `product:${proof.productRef}`,
    `channel:${proof.channel}`,
    proof.eventType ? `event:${proof.eventType}` : null,
  ].filter(Boolean).join(" | ");

  // The fixed-size marker comes first so long descriptions cannot truncate retry identity.
  return `MONEY_TRUTH_KEY proof_sha256:${proofKey(proof.proofId)} | ${description} | MONEY_TRUTH ${proofSummary}`.slice(0, 500);
}

/**
 * Credit a confirmed live payment amount to the active Empire Challenge.
 * Calls without a complete live proof packet are intentionally refused.
 */
export async function creditChallengePayment(
  amountDollars: number,
  source: string,
  description: string,
  proof?: ChallengePaymentProof,
): Promise<ChallengeCreditResult> {
  if (!amountDollars || amountDollars <= 0) return { credited: false, reason: "non_positive_amount" };

  const missing = missingProofFields(proof);
  if (missing.length > 0) {
    console.warn("[ChallengeHook] Refused challenge credit without live payment proof", {
      source,
      amountDollars,
      missing,
      mode: proof?.mode ?? "unknown",
      proofId: proof?.proofId,
    });
    return { credited: false, reason: `missing_live_payment_proof:${missing.join(",")}` };
  }

  const liveProof = proof as ChallengePaymentProof;

  try {
    // All cooperating hook calls lock the selected challenge before checking the
    // existing proof. Both writes commit together or roll back together. This
    // relies on transactional tables and the same database for both tables.
    const outcome = await db.db.transaction(async (tx: { execute: (query: any) => Promise<any> }): Promise<ChallengeCreditResult> => {
      const result = await tx.execute(sql`
        SELECT id, current_revenue, target_revenue FROM empire_challenges WHERE status = 'active' LIMIT 1 FOR UPDATE
      `);
      const rows = extractRows(result);
      if (!rows[0]) return { credited: false, reason: "no_active_challenge", proofId: liveProof.proofId };

      const challenge = rows[0];
      const descriptionWithProof = buildRecordedDescription(description, liveProof);
      const marker = `MONEY_TRUTH_KEY proof_sha256:${proofKey(liveProof.proofId)}`;
      // A locking/current read sees the latest committed proof after waiting for
      // the challenge-row lock, including under REPEATABLE READ isolation.
      const duplicateResult = await tx.execute(sql`
        SELECT id FROM empire_challenge_transactions
        WHERE challenge_id = ${challenge.id}
          AND source = ${source}
          AND (description LIKE ${`%proof:${liveProof.proofId}%`}
            OR LEFT(description, ${marker.length}) = ${marker})
        LIMIT 1 FOR UPDATE
      `);
      if (extractRows(duplicateResult)[0]) {
        return {
          credited: false,
          reason: "duplicate_payment_proof",
          challengeId: challenge.id,
          amountDollars,
          proofId: liveProof.proofId,
        };
      }

      await tx.execute(sql`
        INSERT INTO empire_challenge_transactions (challenge_id, amount, source, description, recorded_at)
        VALUES (${challenge.id}, ${amountDollars}, ${source}, ${descriptionWithProof}, NOW())
      `);

      // MySQL single-table UPDATE assignments are evaluated left-to-right: the counter is already incremented below.
      const updateResult = await tx.execute(sql`
        UPDATE empire_challenges
        SET
          current_revenue = current_revenue + ${amountDollars},
          status = CASE WHEN current_revenue >= target_revenue THEN 'met' ELSE status END,
          timestamp_met = CASE WHEN current_revenue >= target_revenue AND timestamp_met IS NULL THEN NOW() ELSE timestamp_met END
        WHERE id = ${challenge.id}
      `);
      // mysql2/Drizzle returns [ResultSetHeader, fields]. Do not commit an
      // inserted transaction if the expected challenge row was not matched.
      if (Number(updateResult?.[0]?.affectedRows) !== 1) throw new Error("Challenge update did not match one row");

      return { credited: true, challengeId: challenge.id, amountDollars, proofId: liveProof.proofId };
    });

    // Only report success after the transaction has committed.
    if (outcome.credited) console.log(`[ChallengeHook] Credited live payment +$${amountDollars.toFixed(2)} from ${source} proof=${liveProof.proofId} → Challenge ${outcome.challengeId}`);
    return outcome;
  } catch (err) {
    console.error("[ChallengeHook] Failed to credit challenge:", err);
    return { credited: false, reason: err instanceof Error ? err.message : String(err), proofId: liveProof.proofId, retryable: true };
  }
}

/**
 * Credit cents to the challenge after the same live-proof gate.
 */
export async function creditChallengePaymentCents(
  amountCents: number,
  source: string,
  description: string,
  proof?: ChallengePaymentProof,
): Promise<ChallengeCreditResult> {
  return creditChallengePayment(amountCents / 100, source, description, proof);
}
