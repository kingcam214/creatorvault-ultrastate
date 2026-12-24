import { readFileSync, mkdtempSync, mkdirSync, writeFileSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  alreadyAppliedSchemaMatches,
  assertVideoTreeMatchesBaseline,
  BASELINE_STATIC_HOMEPAGE_ASSETS,
  isBaselineStaticHomepagePath,
  requiresFailureStop,
  validControllerArguments,
  type ReleaseState,
} from "./consolidatedReleaseRunner";
import { CONSOLIDATED_SECURITY_BASELINE, routineReleasePathAllowed, assertReviewedPrivilegedInventory } from "./consolidatedReleasePolicy";

const SHA = "a".repeat(40);
const root = path.resolve(import.meta.dirname, "..");
const source = readFileSync(
  path.join(root, "scripts/consolidatedReleaseRunner.ts"),
  "utf8"
);
const policySource = readFileSync(
  path.join(root, "scripts/consolidatedReleasePolicy.ts"),
  "utf8"
);

function state(phase: ReleaseState["phase"]): ReleaseState {
  return { sha: SHA, phase, code: "SYNTHETIC_FIXED_CODE" };
}

describe("consolidated non-rotating guarded release", () => {
  it("contains no second JWT rotation or .env rewrite path", () => {
    expect(source).not.toContain("randomBytes(");
    expect(source).not.toContain("replaceJwtKey");
    expect(source).not.toContain("atomicPersistKey");
    expect(source).toContain("jwtRotation: false");
    expect(source).toContain("activateConsolidatedSigningSource");
    expect(source).toContain("assertNewKey(key)");
  });

  it("uses the actual verified predecessor and retains the old signing epoch", () => {
    expect(CONSOLIDATED_SECURITY_BASELINE).toBe("3762e69c7bf5e59b3e6070085f2fbd4b3fb2c8da");
    expect(policySource).not.toContain("CONSOLIDATED_RELEASE_CHECKOUT_PARENT");
    expect(policySource).not.toContain("43197ff412d92324db03559b63eafc578d62dcbf");
    expect(source).toContain("assertLiveConsolidatedRelease()");
    expect(source).toContain("CONSOLIDATED_BASELINE_NOT_VERIFIED");
    expect(source).toContain("retainedVerifiedRollbackRoot");
  });

  it("measures VPS bytes, inodes and release directories without cleanup or secret reads", () => {
    const workflow = readFileSync(
      path.join(root, ".github/workflows/deploy.yml"),
      "utf8"
    );
    const diagnostic = workflow
      .split("- name: Read-only VPS release filesystem diagnostics")[1]
      ?.split("- name:")[0];
    expect(diagnostic).toBeDefined();
    expect(diagnostic).toContain("fs.statfs(directory,{bigint:true})");
    expect(diagnostic).toContain("freeInodes:stat.ffree.toString()");
    expect(diagnostic).toContain("'/usr/bin/du'");
    expect(diagnostic).toContain("deletionAuthorized:false");
    expect(diagnostic).toContain(
      "READ_ONLY_STORAGE_DIAGNOSTICS_COMPLETE_NO_FILES_CHANGED"
    );
    expect(diagnostic).not.toMatch(
      /\b(?:unlink|writeFile|rename|mkdir|chmod|chown|truncate|rmdir|rmSync)\s*\(/
    );
    expect(diagnostic).not.toMatch(
      /\b(?:pm2|mysqldump|mariadb|apt-get|curl|fetch)\b/
    );
    expect(diagnostic).not.toContain("JWT_SECRET");
    expect(diagnostic).not.toContain("DATABASE_URL");
    expect(diagnostic).not.toMatch(/readFile\([^\n]*["']\.env["']/);
    expect(diagnostic).not.toContain("continue-on-error");
    expect(
      workflow.indexOf("Read-only VPS release filesystem diagnostics")
    ).toBeGreaterThan(
      workflow.indexOf("Validate Phase A release scope and preserved security")
    );
    expect(workflow).toContain(
      'bash "$CREATORVAULT_RELEASE_WORKSPACE/deploy_work_to_prod.sh"'
    );
  });

  it("runs the unchanged private lifecycle fixture with the existing noninteractive root boundary", () => {
    const workflow = readFileSync(
      path.join(root, ".github/workflows/deploy.yml"),
      "utf8"
    );
    const lifecycleStep = workflow
      .split("- name: Native Body Cinema Phase A lifecycle regressions")[1]
      ?.split("- name:")[0];
    expect(lifecycleStep).toContain(
      'sudo -n env PATH="$PATH" bash "$CREATORVAULT_RELEASE_WORKSPACE/scripts/run-body-cinema-phase-a-tests.sh"'
    );
    expect(lifecycleStep).not.toContain("continue-on-error");
    expect(workflow).toContain('git merge-base --is-ancestor "$CREATORVAULT_RELEASE_BEFORE" "$GITHUB_SHA"');
    expect(workflow).toContain("github.event.forced");
    expect(workflow).toContain("github.ref_protected");
    expect(workflow).not.toContain("pnpm','store','prune");
    expect(workflow).not.toContain("Reclaim disposable build cache");
  });

  it("permits ordinary app changes but fences operational, authentication and schema paths", () => {
    for (const file of ["TODO.md", "client/src/new/feature.tsx", "server/routers/new-feature.ts", "shared/feature.ts", "docs/ROUTINE_RELEASE.md", ".github/workflows/deploy.yml", "scripts/consolidatedReleasePolicy.ts"]) expect(routineReleasePathAllowed(file)).toBe(true);
    for (const file of ["drizzle/schema.ts", "drizzle/9999_new.sql", "package.json", "pnpm-lock.yaml", "scripts/arbitrary.ts", "server/_core/authenticationRoutes.ts", "server/_core/trpc.ts", "client/.env", "public/key.pem", "server/migrations/new.ts", "shared/schema.ts"]) expect(routineReleasePathAllowed(file)).toBe(false);
  });

  it("permits only the exact owner-reviewed privileged inventory and rejects additions, removals and rewritten bytes", () => {
    const inventory = readFileSync(path.join(root, "scripts/security-privileged-procedures.json"));
    expect(routineReleasePathAllowed("scripts/security-privileged-procedures.json")).toBe(true);
    expect(() => assertReviewedPrivilegedInventory(inventory)).not.toThrow();
    const entries = JSON.parse(inventory.toString()) as string[];
    expect(entries).toContain("bodyCinema.attestationAdmin.uncovered");
    for (const altered of [
      JSON.stringify([...entries, "bodyCinema.unreviewedAdmin"]),
      JSON.stringify(entries.filter(entry => entry !== "bodyCinema.attestationAdmin.uncovered")),
      inventory.toString() + "\n",
    ]) expect(() => assertReviewedPrivilegedInventory(altered)).toThrow("UNREVIEWED_PRIVILEGED_INVENTORY_BYTES");
  });

  it("holds the verified security baseline on pre-activation failure and fails closed only after activation intent", () => {
    expect(requiresFailureStop(state("preflight"))).toBe(false);
    expect(requiresFailureStop(state("migrating"))).toBe(false);
    expect(requiresFailureStop(state("activation-intent"))).toBe(true);
    expect(requiresFailureStop(state("ready"))).toBe(true);
    expect(requiresFailureStop(state("failed"))).toBe(true);
    expect(requiresFailureStop(state("verified"))).toBe(false);
    expect(requiresFailureStop(state("rolled-back"))).toBe(false);
    expect(source).toContain('pm2", ["stop", "creatorvault"]');
    expect(source).not.toContain('pm2", ["delete", "creatorvault"]');
  });

  it("requires durable verified boot or ready plus the transient supervisor", () => {
    expect(source).toContain('state.phase === "verified"');
    expect(source).toContain('state.phase === "ready" && (await systemdActive');
    expect(source).toContain("CONSOLIDATED_BOOT_REQUIRES_ACTIVE_SUPERVISOR");
    expect(source).toContain("CONSOLIDATED_SECURITY_BASELINE_RECORD_INVALID");
  });

  it("does not silently clean up existing verifier fixtures on failure", () => {
    const failureGuard = source.split("async function failureGuard(")[1]?.split("async function runProductionRelease(")[0];
    expect(failureGuard).toBeDefined();
    expect(failureGuard).not.toContain("cleanupOwnedFixture(");
  });

  it("exposes a strict no-argv controller surface and fixed-code-only failures", () => {
    expect(validControllerArguments(["node", "controller"])).toBe(true);
    expect(
      validControllerArguments(["node", "controller", "--check-checkout"])
    ).toBe(true);
    expect(
      validControllerArguments(["node", "controller", "--supervised"])
    ).toBe(true);
    expect(
      validControllerArguments(["node", "controller", "--failure-stop"])
    ).toBe(true);
    expect(validControllerArguments(["node", "controller", "--unsafe"])).toBe(
      false
    );
    expect(
      validControllerArguments(["node", "controller", "--supervised", "extra"])
    ).toBe(false);
    expect(source).toContain("CONSOLIDATED_UNSUPPORTED_RELEASE_ARGUMENTS");
    expect(source).toContain("code: errorCode(error)");
  });

  it("recognizes only both exact already-applied inspector stems with nothing pending", () => {
    const names = [
      "0024_stripe_creator_net_payouts",
      "0025_persona_vault_chained_continuity",
    ];
    expect(
      alreadyAppliedSchemaMatches({ pending: [], alreadyApplied: names })
    ).toBe(true);
    expect(
      alreadyAppliedSchemaMatches({
        pending: [],
        alreadyApplied: [...names].reverse(),
      })
    ).toBe(true);
    for (const alreadyApplied of [
      [],
      names.slice(0, 1),
      [names[0]!, names[0]!],
      [...names, "unknown"],
      names.map(name => `drizzle/${name}.sql`),
      names.map(name => `${name}.sql`),
    ]) {
      expect(alreadyAppliedSchemaMatches({ pending: [], alreadyApplied })).toBe(
        false
      );
    }
    expect(
      alreadyAppliedSchemaMatches({
        pending: [names[0]!],
        alreadyApplied: names,
      })
    ).toBe(false);
  });
  it("keeps root protections, read-only schema proofs, and one guarded reload explicit", () => {
    expect(source).toContain("CONSOLIDATED_ROOT_CONTEXT_REQUIRED");
    expect(source).toContain("assertRootPrivateFile(lock");
    expect(source).toContain("inspectConsolidatedMigrations");
    expect(source).toContain("verifyExistingApprovedAdditiveSchema");
    expect(source).toContain(
      "CONSOLIDATED_ADDITIVE_SCHEMA_NOT_ALREADY_APPLIED"
    );
    expect(source).not.toContain("applyConsolidatedMigrations");
    expect(source).toContain("verifyBodyCinemaPhaseAMigrationReadOnly");
    expect(source).not.toContain("applyBodyCinemaPhaseAMigration(");
    expect(source).toContain('runTransaction(inputs');
    expect(source).toContain('CONSOLIDATED_READY_FOR_VERIFICATION');
    expect(source).toContain('CONSOLIDATED_ROLLBACK_VERIFIED');
    expect(source).toContain("CONSOLIDATED_AUTHORITATIVE_ENV_CHANGED");
  });
  it("retains root, homepage, session, fresh-login, ordinary-role, and owner proofs", () => {
    for (const required of [
      "verifyHomepage",
      "CONSOLIDATED_RETAINED_SESSION_FAILED",
      "CONSOLIDATED_NATIVE_LOGIN_SIGNATURE_FAILED",
      "CONSOLIDATED_ORDINARY_OWNER_READ_NOT_DENIED",
      "CONSOLIDATED_OWNER_READ_FAILED",
      "CONSOLIDATED_DEVELOPMENT_LOGIN_NOT_RETIRED",
    ])
      expect(source).toContain(required);
  });
  it("permits the local trailer cut only under the existing test proof gate", () => {
    expect(policySource).toContain(
      "LOCAL_TRAILER_CUT_PRODUCTION_ENABLEMENT_FORBIDDEN"
    );
    expect(policySource).toContain('environment\\.NODE_ENV !== "test"');
  });
  it("launches the built controller with plain Node and a hook-free environment", () => {
    const launcher = readFileSync(
      path.join(root, "deploy_work_to_prod.sh"),
      "utf8"
    );
    expect(launcher).not.toContain("exec pnpm exec tsx");
    expect(launcher).toContain(
      'node "$PWD/dist/consolidated-release-runtime.mjs"'
    );
    for (const key of [
      "NODE_OPTIONS",
      "NODE_PATH",
      "NODE_DEBUG",
      "NODE_DEBUG_NATIVE",
      "LD_PRELOAD",
      "LD_LIBRARY_PATH",
    ])
      expect(launcher).toContain(`-u ${key}`);
    expect(source).toContain("CONSOLIDATED_UNTRUSTED_PRELOAD_ENVIRONMENT");
  });
  it("rejects unmapped and symlinked videos without deleting fixture data", async () => {
    const sha = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
    const fixture = mkdtempSync(path.join(tmpdir(), "cv-video-map-"));
    const dist = path.join(fixture, "dist");
    const videos = path.join(dist, "public/videos");
    mkdirSync(videos, { recursive: true });
    writeFileSync(path.join(videos, "creator-upload.mp4"), "creator data");
    await expect(assertVideoTreeMatchesBaseline(root, sha, dist)).rejects.toMatchObject({ code: "CONSOLIDATED_MUTABLE_VIDEO_UNMAPPED" });
    const other = path.join(fixture, "other/public/videos");
    mkdirSync(path.dirname(other), { recursive: true });
    symlinkSync(videos, other);
    await expect(assertVideoTreeMatchesBaseline(root, sha, path.join(fixture, "other"))).rejects.toMatchObject({ code: "CONSOLIDATED_MUTABLE_VIDEO_UNMAPPED" });
    expect(readFileSync(path.join(videos, "creator-upload.mp4"), "utf8")).toBe("creator data");
  });

  it("accepts ordinary packaged uploads but rejects traversal and sensitive paths", () => {
    for (const file of ["public/uploads/user.mp4", "public/uploads/vaultx/homepage-trailer/other.mp4"]) expect(isBaselineStaticHomepagePath(file, false)).toBe(true);
    for (const file of ["uploads", "public/logs", "public/uploads/../.env", "public/uploads/.env.local", "public/uploads/private.key"]) expect(isBaselineStaticHomepagePath(file, false)).toBe(false);
    expect(isBaselineStaticHomepagePath("public/uploads", true)).toBe(true);
    expect(isBaselineStaticHomepagePath("public/uploads/real-users", true)).toBe(true);
  });
});
