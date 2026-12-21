import { generateKeyPairSync, sign } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import {
  canonicalSourceConsentBytes,
  createSourceConsentEvaluator,
  MAX_REVOCATION_AGE_MS,
  type SourceConsentAdapters,
  type SourceConsentContext,
  type SourceConsentEvidence,
  type SourceConsentPayload,
} from "./sourceConsentContract";

// Synthetic keys and metadata only. These tests do not access footage or services.
const { privateKey, publicKey } = generateKeyPairSync("ed25519");
const now = Date.parse("2026-12-21T12:00:00.000Z");
const iso = (ms: number) => new Date(ms).toISOString();
const text = "I consent to this exact original source being processed for the selected purpose.";

function fixture() {
  const context: SourceConsentContext = {
    creatorId: "creator-42",
    assetId: "asset-99",
    sourceSha256: "a".repeat(64),
    originalUploadedAt: iso(now - 86400000),
    purpose: "prepare-video",
  };
  const payload: SourceConsentPayload = {
    ...context,
    version: "source-consent/v1",
    consentId: "consent-1",
    identityIssuer: "synthetic-issuer",
    identitySubject: "synthetic-subject",
    statement: text,
    signedAt: iso(now - 60000),
    expiresAt: iso(now + 3600000),
    keyId: "synthetic-key",
  };
  const evidence = signed(payload);
  const identity = {
    creatorId: context.creatorId,
    identityIssuer: payload.identityIssuer,
    identitySubject: payload.identitySubject,
    status: "verified-adult" as const,
    verifiedAt: iso(now - 2 * 86400000),
    validUntil: iso(now + 86400000),
  };
  const key = {
    creatorId: context.creatorId,
    identityIssuer: payload.identityIssuer,
    identitySubject: payload.identitySubject,
    keyId: payload.keyId,
    publicKey,
    notBefore: iso(now - 2 * 86400000),
    notAfter: iso(now + 86400000),
  };
  const adapters: SourceConsentAdapters = {
    canonicalStatementForPurpose: () => text,
    verifyIdentity: () => ({ ...identity }),
    resolveSigningKey: () => ({ ...key }),
    getRevocationSnapshot: (query) => ({ ...query, asOf: iso(now - 10000), consent: "active", identity: "active", signingKey: "active" }),
  };
  const evaluate = (a: Partial<SourceConsentAdapters> = adapters) => createSourceConsentEvaluator(a, { clock: () => now, verifierTimeoutMs: 30 });
  return { context, payload, evidence, identity, key, adapters, evaluate };
}
function signed(payload: SourceConsentPayload): SourceConsentEvidence {
  return { ...payload, signatureBase64: sign(null, canonicalSourceConsentBytes(payload), privateKey).toString("base64") };
}

async function expectDenied(promise: Promise<{ allowed: boolean }>) {
  expect((await promise).allowed).toBe(false);
}

describe("unwired source consent contract", () => {
  it("accepts a complete, independently verified synthetic adult identity and matching Ed25519 consent", async () => {
    const f = fixture();
    expect(await f.evaluate()(f.context, f.evidence)).toEqual({ allowed: true });
  });

  it("uses the configured policy and binds revocation to the SHA-256 of the exact signed bytes", async () => {
    const f = fixture();
    const policy = vi.fn(f.adapters.canonicalStatementForPurpose);
    const revocations = vi.fn(f.adapters.getRevocationSnapshot);
    expect(await f.evaluate({ ...f.adapters, canonicalStatementForPurpose: policy, getRevocationSnapshot: revocations })(f.context, f.evidence)).toEqual({ allowed: true });
    expect(policy).toHaveBeenCalledWith(f.context.purpose);
    const { createHash } = await import("node:crypto");
    expect(revocations).toHaveBeenCalledWith(expect.objectContaining({ consentId: f.payload.consentId, payloadSha256: createHash("sha256").update(canonicalSourceConsentBytes(f.payload)).digest("hex") }));
  });

  it("denies with no dependencies, including caller-supplied approval flags and keys", async () => {
    const f = fixture();
    const forged = { ...f.evidence, adult: true, verified: true, allowed: true, signatureValid: true, publicKey };
    await expectDenied(createSourceConsentEvaluator()(f.context, forged));
    await expectDenied(f.evaluate({})(f.context, forged));
  });

  it.each(["canonicalStatementForPurpose", "verifyIdentity", "resolveSigningKey", "getRevocationSnapshot"] as const)("denies when %s is missing", async (name) => {
    const f = fixture();
    const adapters = { ...f.adapters, [name]: undefined };
    await expectDenied(f.evaluate(adapters)(f.context, f.evidence));
  });

  it.each(["canonicalStatementForPurpose", "verifyIdentity", "resolveSigningKey", "getRevocationSnapshot"] as const)("denies when %s throws or rejects", async (name) => {
    const f = fixture();
    const adapters = { ...f.adapters, [name]: async () => { throw new Error("offline"); } } as SourceConsentAdapters;
    expect(await f.evaluate(adapters)(f.context, f.evidence)).toEqual({ allowed: false, reason: "verifier_unavailable" });
  });

  it.each(["canonicalStatementForPurpose", "verifyIdentity", "resolveSigningKey", "getRevocationSnapshot"] as const)("denies when %s returns no record", async (name) => {
    const f = fixture();
    const adapters = { ...f.adapters, [name]: () => null } as SourceConsentAdapters;
    expect(await f.evaluate(adapters)(f.context, f.evidence)).toEqual({ allowed: false, reason: "verifier_unavailable" });
  });

  it.each(["canonicalStatementForPurpose", "verifyIdentity", "resolveSigningKey", "getRevocationSnapshot"] as const)("never treats a bare boolean returned by %s as proof", async (name) => {
    const f = fixture();
    const adapters = { ...f.adapters, [name]: () => true } as unknown as SourceConsentAdapters;
    await expectDenied(f.evaluate(adapters)(f.context, f.evidence));
  });

  it("denies a hung verifier rather than waiting forever", async () => {
    const f = fixture();
    const evaluator = createSourceConsentEvaluator({ ...f.adapters, verifyIdentity: () => new Promise(() => {}) }, { clock: () => now, verifierTimeoutMs: 10 });
    expect(await evaluator(f.context, f.evidence)).toEqual({ allowed: false, reason: "verifier_unavailable" });
  });

  it.each([null, undefined, false, true, {}, [], "proof"])("denies missing or malformed input %s", async (bad) => {
    const f = fixture();
    await expectDenied(f.evaluate()(f.context, bad));
    await expectDenied(f.evaluate()(bad, f.evidence));
  });

  it.each([
    ["creatorId", ""], ["assetId", ""], ["purpose", ""], ["consentId", ""],
    ["identityIssuer", ""], ["identitySubject", ""], ["keyId", ""],
    ["version", "v2"], ["statement", ""], ["sourceSha256", "A".repeat(64)],
    ["sourceSha256", "a".repeat(63)], ["originalUploadedAt", "yesterday"],
    ["signedAt", "2026-02-30T00:00:00.000Z"], ["expiresAt", ""],
    ["signatureBase64", ""], ["signatureBase64", "not base64"],
  ])("denies malformed or missing evidence field %s", async (field, value) => {
    const f = fixture();
    await expectDenied(f.evaluate()(f.context, { ...f.evidence, [field]: value }));
  });

  it.each([
    ["creatorId", "other-creator"], ["assetId", "other-asset"],
    ["sourceSha256", "b".repeat(64)], ["originalUploadedAt", iso(now - 86401000)],
    ["purpose", "other-purpose"],
  ])("denies server context mismatch for %s", async (field, value) => {
    const f = fixture();
    expect(await f.evaluate()({ ...f.context, [field]: value }, f.evidence)).toEqual({ allowed: false, reason: "mismatch" });
  });

  it("rejects a different statement even if the signer genuinely signed it", async () => {
    const f = fixture();
    await expectDenied(f.evaluate()(f.context, signed({ ...f.payload, statement: text + " " })));
  });

  it.each(["unverified", "minor", "revoked", "unknown", true])("rejects identity status %s despite a valid signature and caller adult claims", async (status) => {
    const f = fixture();
    const adapters = { ...f.adapters, verifyIdentity: () => ({ ...f.identity, status }) } as unknown as SourceConsentAdapters;
    await expectDenied(f.evaluate(adapters)(f.context, { ...f.evidence, adult: true, identityVerified: true }));
  });

  it.each([
    ["creatorId", "other-creator"], ["identityIssuer", "untrusted-issuer"],
    ["identitySubject", "other-subject"], ["verifiedAt", iso(now)],
    ["verifiedAt", "invalid"], ["validUntil", iso(now)],
    ["validUntil", "invalid"],
  ])("rejects identity record with incorrect %s", async (field, value) => {
    const f = fixture();
    const adapters = { ...f.adapters, verifyIdentity: () => ({ ...f.identity, [field]: value }) } as SourceConsentAdapters;
    await expectDenied(f.evaluate(adapters)(f.context, f.evidence));
  });

  it.each([
    ["creatorId", "other-creator"], ["identityIssuer", "other-issuer"],
    ["identitySubject", "other-subject"], ["keyId", "other-key"],
    ["notBefore", iso(now)], ["notAfter", iso(now)], ["notAfter", "invalid"],
    ["publicKey", "browser-key"],
  ])("rejects signing key record with incorrect %s", async (field, value) => {
    const f = fixture();
    const adapters = { ...f.adapters, resolveSigningKey: () => ({ ...f.key, [field]: value }) } as SourceConsentAdapters;
    await expectDenied(f.evaluate(adapters)(f.context, f.evidence));
  });

  it("rejects a public key supplied in evidence and a private or non-Ed25519 resolved key", async () => {
    const f = fixture();
    const other = generateKeyPairSync("ed25519");
    const forged = { ...f.evidence, publicKey: other.publicKey, signatureBase64: sign(null, canonicalSourceConsentBytes(f.payload), other.privateKey).toString("base64") };
    await expectDenied(f.evaluate()(f.context, forged));
    await expectDenied(f.evaluate({ ...f.adapters, resolveSigningKey: () => ({ ...f.key, publicKey: privateKey }) })(f.context, f.evidence));
    const rsa = generateKeyPairSync("rsa", { modulusLength: 2048 });
    await expectDenied(f.evaluate({ ...f.adapters, resolveSigningKey: () => ({ ...f.key, publicKey: rsa.publicKey }) })(f.context, f.evidence));
  });

  it("rejects a flipped signature byte, a signature from an attacker key, and a noncanonical encoding", async () => {
    const f = fixture();
    const bytes = Buffer.from(f.evidence.signatureBase64, "base64");
    bytes[0] ^= 1;
    const attacker = generateKeyPairSync("ed25519");
    for (const signatureBase64 of [bytes.toString("base64"), sign(null, canonicalSourceConsentBytes(f.payload), attacker.privateKey).toString("base64"), f.evidence.signatureBase64.replace(/=/g, "")]) {
      await expectDenied(f.evaluate()(f.context, { ...f.evidence, signatureBase64 }));
    }
  });

  it.each([
    ["consentId", "consent-2"], ["signedAt", iso(now - 59000)],
    ["expiresAt", iso(now + 7200000)], ["version", "source-consent/v2"],
  ])("rejects an altered signed %s with the old signature", async (field, value) => {
    const f = fixture();
    await expectDenied(f.evaluate()(f.context, { ...f.evidence, [field]: value }));
  });

  it("rejects reusing a valid signature for a different source even when server context also changes", async () => {
    const f = fixture();
    const change = { assetId: "asset-100", sourceSha256: "b".repeat(64) };
    await expectDenied(f.evaluate()({ ...f.context, ...change }, { ...f.evidence, ...change }));
  });

  it("rejects reusing a valid signature for a different creator even if verifiers recognize that creator", async () => {
    const f = fixture();
    const creatorId = "creator-else";
    const adapters = { ...f.adapters, verifyIdentity: () => ({ ...f.identity, creatorId }), resolveSigningKey: () => ({ ...f.key, creatorId }) };
    await expectDenied(f.evaluate(adapters)({ ...f.context, creatorId }, { ...f.evidence, creatorId }));
  });

  it.each([
    ["consentId", "consent-2"], ["creatorId", "creator-2"],
    ["identityIssuer", "issuer-2"], ["identitySubject", "subject-2"],
    ["assetId", "asset-2"], ["sourceSha256", "b".repeat(64)],
    ["originalUploadedAt", iso(now - 86401000)], ["purpose", "other-purpose"],
    ["statement", text + " Changed."], ["signedAt", iso(now - 59000)],
    ["expiresAt", iso(now + 7200000)], ["keyId", "key-2"],
  ])("cryptographically rejects alteration of signed %s even when context and verifier records match", async (field, value) => {
    const f = fixture();
    const changed = { ...f.evidence, [field]: value };
    const context = { ...f.context };
    if (field in context) Object.assign(context, { [field]: value });
    const adapters: SourceConsentAdapters = {
      ...f.adapters,
      canonicalStatementForPurpose: () => field === "statement" ? value : text,
      verifyIdentity: (query) => ({ ...f.identity, ...query }),
      resolveSigningKey: (query) => ({ ...f.key, ...query }),
    };
    expect(await f.evaluate(adapters)(context, changed)).toEqual({ allowed: false, reason: "invalid_evidence" });
  });

  it("rejects future signatures, signatures predating upload, and expired consent", async () => {
    const f = fixture();
    for (const payload of [
      { ...f.payload, signedAt: iso(now + 1000) },
      { ...f.payload, signedAt: iso(now - 2 * 86400000) },
      { ...f.payload, expiresAt: iso(now) },
    ]) await expectDenied(f.evaluate()(f.context, signed(payload)));
  });

  it.each(["consent", "identity", "signingKey"] as const)("rejects revoked and unknown %s status", async (field) => {
    const f = fixture();
    for (const status of ["revoked", "unknown"] as const) {
      const adapters: SourceConsentAdapters = { ...f.adapters, getRevocationSnapshot: (query) => ({ ...query, asOf: iso(now - 1000), consent: "active", identity: "active", signingKey: "active", [field]: status }) };
      await expectDenied(f.evaluate(adapters)(f.context, f.evidence));
    }
  });

  it.each([
    ["creatorId", "other-creator"], ["identityIssuer", "other-issuer"], ["identitySubject", "other-subject"],
    ["keyId", "other-key"], ["consentId", "other-consent"], ["payloadSha256", "b".repeat(64)],
  ])("rejects revocation snapshot bound to a different %s", async (field, value) => {
    const f = fixture();
    const adapters: SourceConsentAdapters = { ...f.adapters, getRevocationSnapshot: (query) => ({ ...query, asOf: iso(now - 1000), consent: "active", identity: "active", signingKey: "active", [field]: value }) };
    await expectDenied(f.evaluate(adapters)(f.context, f.evidence));
  });

  it("rejects stale, future, pre-signing and malformed revocation timestamps", async () => {
    const f = fixture();
    for (const asOf of [iso(now - MAX_REVOCATION_AGE_MS - 1), iso(now + 1), iso(now - 61000), "invalid"]) {
      const adapters: SourceConsentAdapters = { ...f.adapters, getRevocationSnapshot: (query) => ({ ...query, asOf, consent: "active", identity: "active", signingKey: "active" }) };
      await expectDenied(f.evaluate(adapters)(f.context, f.evidence));
    }
  });

  it("accepts revocation freshness at the inclusive boundary when the signature predates it", async () => {
    const f = fixture();
    const payload = { ...f.payload, signedAt: iso(now - MAX_REVOCATION_AGE_MS - 1000) };
    const adapters: SourceConsentAdapters = { ...f.adapters, getRevocationSnapshot: (query) => ({ ...query, asOf: iso(now - MAX_REVOCATION_AGE_MS), consent: "active", identity: "active", signingKey: "active" }) };
    expect(await f.evaluate(adapters)(f.context, signed(payload))).toEqual({ allowed: true });
  });

  it("rejects a bad clock or verifier timeout configuration", async () => {
    const f = fixture();
    await expectDenied(createSourceConsentEvaluator(f.adapters, { clock: () => NaN })(f.context, f.evidence));
    await expectDenied(createSourceConsentEvaluator(f.adapters, { verifierTimeoutMs: 0 })(f.context, f.evidence));
  });
});
