import { createHash, KeyObject, verify } from "node:crypto";

/**
 * Preparatory contract only: this module is not wired to any request or render path.
 * The factory MUST be called only by server initialization with server-owned adapters.
 * Context MUST come from authenticated server state, trusted upload metadata and a
 * server-selected purpose, never directly from request fields. The SHA-256 must have
 * been computed by the server over the original upload, not asserted by a browser.
 * Identity verification is independent of possession of a signing key: the adapter
 * must authenticate the issuer, verify identity and adult status at signing, and
 * report only current, unrevoked verification records. Revocation data must come
 * from trusted sources and cover the consent, identity and signing key. No real
 * issuer, storage or adapter is supplied here. Missing dependencies always deny.
 */

export interface SourceConsentContext {
  creatorId: string;
  assetId: string;
  sourceSha256: string;
  originalUploadedAt: string;
  purpose: string;
}

export interface SourceConsentPayload extends SourceConsentContext {
  version: "source-consent/v1";
  consentId: string;
  identityIssuer: string;
  identitySubject: string;
  statement: string;
  signedAt: string;
  expiresAt: string;
  keyId: string;
}

export interface SourceConsentEvidence extends SourceConsentPayload {
  signatureBase64: string;
}

type IdentityQuery = Readonly<{
  creatorId: string;
  identityIssuer: string;
  identitySubject: string;
}>;
type KeyQuery = IdentityQuery & Readonly<{ keyId: string }>;
type RevocationQuery = KeyQuery & Readonly<{ consentId: string; payloadSha256: string }>;

export interface VerifiedIdentity extends IdentityQuery {
  // Only a server verifier may assert this; it is not read from evidence.
  status: "verified-adult" | "unverified" | "minor" | "revoked";
  verifiedAt: string;
  validUntil: string;
}

export interface TrustedSigningKey extends KeyQuery {
  // Returned by a server-owned resolver, never from source-consent evidence.
  publicKey: KeyObject;
  notBefore: string;
  notAfter: string;
}

type RevocationStatus = "active" | "revoked" | "unknown";
export interface RevocationSnapshot extends RevocationQuery {
  asOf: string;
  consent: RevocationStatus;
  identity: RevocationStatus;
  signingKey: RevocationStatus;
}

export interface SourceConsentAdapters {
  canonicalStatementForPurpose(purpose: string): string | null | Promise<string | null>;
  verifyIdentity(query: IdentityQuery): VerifiedIdentity | null | Promise<VerifiedIdentity | null>;
  resolveSigningKey(query: KeyQuery): TrustedSigningKey | null | Promise<TrustedSigningKey | null>;
  getRevocationSnapshot(query: RevocationQuery): RevocationSnapshot | null | Promise<RevocationSnapshot | null>;
}

export type ConsentDecision =
  | { allowed: true }
  | { allowed: false; reason: "bad_input" | "mismatch" | "invalid_evidence" | "verifier_unavailable" };

// Provisional maximum freshness, not a production policy decision. A future
// integration must review this value and whether its sources meet this SLA.
export const MAX_REVOCATION_AGE_MS = 5 * 60 * 1000;
const DEFAULT_TIMEOUT_MS = 2000;
const DENY = (reason: Exclude<ConsentDecision, { allowed: true }>["reason"]): ConsentDecision => ({ allowed: false, reason });
const ID_FIELDS = ["creatorId", "assetId", "purpose", "consentId", "identityIssuer", "identitySubject", "keyId"] as const;
const PAYLOAD_FIELDS = ["version", "consentId", "creatorId", "identityIssuer", "identitySubject", "assetId", "sourceSha256", "originalUploadedAt", "purpose", "statement", "signedAt", "expiresAt", "keyId"] as const;

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function id(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 256 && value === value.trim() && !/[\u0000-\u001f\u007f]/.test(value);
}
function statement(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 8192;
}
function timestamp(value: unknown): number | null {
  if (typeof value !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value)) return null;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString() === value ? time : null;
}
function signature(value: unknown): Buffer | null {
  if (typeof value !== "string" || !/^[A-Za-z0-9+/]{86}==$/.test(value)) return null;
  const bytes = Buffer.from(value, "base64");
  return bytes.length === 64 && bytes.toString("base64") === value ? bytes : null;
}

/** Fixed field order, version/domain separation and exact UTF-8 statement bytes. */
export function canonicalSourceConsentBytes(payload: SourceConsentPayload): Buffer {
  return Buffer.from("CreatorVault source consent v1\n" + JSON.stringify(PAYLOAD_FIELDS.map((field) => payload[field])), "utf8");
}

async function bounded<T>(operation: () => T | Promise<T>, timeoutMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      Promise.resolve().then(operation),
      new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("verifier timeout")), timeoutMs); }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/**
 * Dependency injection is an initialization boundary, NOT a request API. Never
 * construct this factory using caller-provided callbacks, clock, policy or keys.
 * The returned allowed result is a contract result only; no production gate exists.
 */
export function createSourceConsentEvaluator(
  adapters?: Partial<SourceConsentAdapters>,
  options?: { clock?: () => number; verifierTimeoutMs?: number },
): (context: unknown, evidence: unknown) => Promise<ConsentDecision> {
  // Snapshot all dependencies so subsequent mutation of the options object cannot
  // change trust configuration. A non-function or unavailable adapter fails closed.
  const policy = adapters?.canonicalStatementForPurpose;
  const identityVerifier = adapters?.verifyIdentity;
  const keyResolver = adapters?.resolveSigningKey;
  const revocationVerifier = adapters?.getRevocationSnapshot;
  const clock = options?.clock ?? Date.now;
  const timeoutMs = options?.verifierTimeoutMs ?? DEFAULT_TIMEOUT_MS;

  return async (rawContext, rawEvidence) => {
    try {
      if (typeof policy !== "function" || typeof identityVerifier !== "function" || typeof keyResolver !== "function" || typeof revocationVerifier !== "function" || typeof clock !== "function" || !Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 10000) return DENY("verifier_unavailable");
      if (!record(rawContext) || !record(rawEvidence)) return DENY("bad_input");

      // Copy primitive fields before awaiting anything; ignore all extra request data.
      const ctx = Object.freeze({ creatorId: rawContext.creatorId, assetId: rawContext.assetId, sourceSha256: rawContext.sourceSha256, originalUploadedAt: rawContext.originalUploadedAt, purpose: rawContext.purpose });
      const e = Object.freeze({ version: rawEvidence.version, consentId: rawEvidence.consentId, creatorId: rawEvidence.creatorId, identityIssuer: rawEvidence.identityIssuer, identitySubject: rawEvidence.identitySubject, assetId: rawEvidence.assetId, sourceSha256: rawEvidence.sourceSha256, originalUploadedAt: rawEvidence.originalUploadedAt, purpose: rawEvidence.purpose, statement: rawEvidence.statement, signedAt: rawEvidence.signedAt, expiresAt: rawEvidence.expiresAt, keyId: rawEvidence.keyId, signatureBase64: rawEvidence.signatureBase64 });
      if (ID_FIELDS.some((field) => !id(e[field])) || !id(ctx.creatorId) || !id(ctx.assetId) || !id(ctx.purpose) || e.version !== "source-consent/v1" || typeof e.sourceSha256 !== "string" || !/^[a-f0-9]{64}$/.test(e.sourceSha256) || typeof ctx.sourceSha256 !== "string" || !/^[a-f0-9]{64}$/.test(ctx.sourceSha256) || !statement(e.statement)) return DENY("bad_input");
      const uploaded = timestamp(e.originalUploadedAt);
      const ctxUploaded = timestamp(ctx.originalUploadedAt);
      const signed = timestamp(e.signedAt);
      const expires = timestamp(e.expiresAt);
      const sig = signature(e.signatureBase64);
      if (uploaded === null || ctxUploaded === null || signed === null || expires === null || !sig || uploaded > signed || signed >= expires) return DENY("bad_input");
      if (e.creatorId !== ctx.creatorId || e.assetId !== ctx.assetId || e.sourceSha256 !== ctx.sourceSha256 || e.originalUploadedAt !== ctx.originalUploadedAt || e.purpose !== ctx.purpose) return DENY("mismatch");

      const canonicalStatement = await bounded(() => policy(ctx.purpose as string), timeoutMs);
      if (!statement(canonicalStatement)) return DENY("verifier_unavailable");
      if (e.statement !== canonicalStatement) return DENY("mismatch");

      const query = Object.freeze({ creatorId: e.creatorId as string, identityIssuer: e.identityIssuer as string, identitySubject: e.identitySubject as string });
      const identity = await bounded(() => identityVerifier(query), timeoutMs);
      if (!record(identity)) return DENY("verifier_unavailable");
      if (identity.creatorId !== query.creatorId || identity.identityIssuer !== query.identityIssuer || identity.identitySubject !== query.identitySubject || identity.status !== "verified-adult") return DENY("invalid_evidence");
      const verifiedAt = timestamp(identity.verifiedAt);
      const identityUntil = timestamp(identity.validUntil);
      if (verifiedAt === null || identityUntil === null || verifiedAt > signed || identityUntil <= verifiedAt) return DENY("invalid_evidence");

      const keyQuery = Object.freeze({ ...query, keyId: e.keyId as string });
      const key = await bounded(() => keyResolver(keyQuery), timeoutMs);
      if (!record(key)) return DENY("verifier_unavailable");
      if (key.creatorId !== keyQuery.creatorId || key.identityIssuer !== keyQuery.identityIssuer || key.identitySubject !== keyQuery.identitySubject || key.keyId !== keyQuery.keyId || !(key.publicKey instanceof KeyObject) || key.publicKey.type !== "public" || key.publicKey.asymmetricKeyType !== "ed25519") return DENY("invalid_evidence");
      const keyStart = timestamp(key.notBefore);
      const keyEnd = timestamp(key.notAfter);
      if (keyStart === null || keyEnd === null || keyStart > signed || keyEnd <= keyStart) return DENY("invalid_evidence");

      const bytes = canonicalSourceConsentBytes(e as SourceConsentPayload);
      if (!verify(null, bytes, key.publicKey, sig)) return DENY("invalid_evidence");
      const revocationQuery = Object.freeze({ ...keyQuery, consentId: e.consentId as string, payloadSha256: createHash("sha256").update(bytes).digest("hex") });
      const revocation = await bounded(() => revocationVerifier(revocationQuery), timeoutMs);
      if (!record(revocation)) return DENY("verifier_unavailable");
      if (revocation.creatorId !== revocationQuery.creatorId || revocation.identityIssuer !== revocationQuery.identityIssuer || revocation.identitySubject !== revocationQuery.identitySubject || revocation.keyId !== revocationQuery.keyId || revocation.consentId !== revocationQuery.consentId || revocation.payloadSha256 !== revocationQuery.payloadSha256 || revocation.consent !== "active" || revocation.identity !== "active" || revocation.signingKey !== "active") return DENY("invalid_evidence");
      const asOf = timestamp(revocation.asOf);
      const now = clock();
      if (!Number.isSafeInteger(now) || now < 0) return DENY("verifier_unavailable");
      if (asOf === null || signed > now || expires <= now || identityUntil <= now || keyEnd <= now || asOf < signed || asOf > now || now - asOf > MAX_REVOCATION_AGE_MS) return DENY("invalid_evidence");
      return { allowed: true };
    } catch {
      // Includes verifier errors/timeouts, malformed objects, key errors and clock errors.
      return DENY("verifier_unavailable");
    }
  };
}
