import { execFileSync } from "node:child_process";
import { readFileSync, lstatSync, realpathSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import {
  requireRelease,
  ReleaseFailure,
  record,
} from "./securityReleasePolicy";
import { collectPrivilegedProcedurePaths } from "./securityProcedureInventory";
import {
  BODY_CINEMA_PHASE_A_MIGRATION,
  BODY_CINEMA_PLAN_SOURCE_SCOPE_MIGRATION,
} from "./bodyCinemaPhaseAMigration";

export const CONSOLIDATED_SECURITY_BASELINE =
  "3762e69c7bf5e59b3e6070085f2fbd4b3fb2c8da";
export const APP_ROOT = "/root/creatorvault";
export const APPROVED_FEATURE_HEADS = {
  stripe: "ccba8cd56f887d041311d4f37d3ec912fd57322d",
  persona: "d0bec580d387f962bb779663f873c9e642f57ae3",
  studio: "be17b8462c926d5f5c9c57111e7e7f328e9e8f2c",
} as const;
export const APPROVED_MIGRATION_HASHES = {
  "drizzle/0024_stripe_creator_net_payouts.sql":
    "a3b210d0e37f82639def85dd451e87bd14fbcf4f0f050cbea17d4ac69b93712c",
  "drizzle/0025_persona_vault_chained_continuity.sql":
    "75ce0eadcb3ee57659a9e3673d39942cc23859a20a41971290c009cc72802715",
} as const;
export const BODY_CINEMA_PHASE_A_MIGRATION_HASHES = {
  [BODY_CINEMA_PHASE_A_MIGRATION.file]: BODY_CINEMA_PHASE_A_MIGRATION.sha256,
  [BODY_CINEMA_PLAN_SOURCE_SCOPE_MIGRATION.file]: BODY_CINEMA_PLAN_SOURCE_SCOPE_MIGRATION.sha256,
} as const;

// The one-time reviewed read-only integration is the only routine-approved
// migration-controller body; changing it requires a separately reviewed policy.
const APPROVED_PHASE_A_CONTROLLER_SHA256 = "c627c09c0e4e291741b2f39a242639fced4abae7a1840845e96b48e5e68bbcf4";

// The owner explicitly requested bodyCinema.attestationAdmin.uncovered in Stage 0.
// This exact inventory includes only that addition; arbitrary inventory edits
// remain forbidden even though the reviewed file can now enter a release.
const APPROVED_PRIVILEGED_INVENTORY_SHA256 = "04bc3c89ad9c3f7eca06f685ab6350df73c90c42d48e92a629ae643ebc001e22";

// Normal product changes may span these trees. Operational and schema changes are
// deliberately narrower; see docs/ROUTINE_RELEASE.md for the trust boundary.
const operationalFiles = new Set([
  ".github/workflows/deploy.yml", "deploy_work_to_prod.sh",
  "scripts/security-privileged-procedures.json",
  "scripts/consolidatedReleasePolicy.ts", "scripts/consolidatedReleaseRunner.ts", "scripts/cv_transaction.py",
  "scripts/cv_transaction_test.py",
  "scripts/consolidatedRelease.test.ts", "scripts/bodyCinemaPhaseAMigration.ts",
  "scripts/bodyCinemaPhaseAMigration.test.ts", "scripts/routineReleasePolicy.test.ts", "scripts/readonlySchemaGate.test.ts",
  "vitest.consolidated-release.config.ts",
]);
export function routineReleasePathAllowed(file: string): boolean {
  if (!file || /[\x00-\x1f\x7f\\]/.test(file) || file.split("/").some(p => !p || p === "." || p === "..")) return false;
  if (operationalFiles.has(file)) return true;
  if (/^(?:server|shared)\/(?:[^/]+\/)*(?:migrations?|schema)(?:\/|\.|$)/i.test(file)) return false;
  if (/\.(?:sql|pem|key|crt|p12)$/i.test(file) || /(^|\/)\.env(?:\.|$)/.test(file)) return false;
  if (file.startsWith("server/_core/") && /(?:auth|trpc|security)/i.test(file)) return false;
  if (/(?:^|\/)(?:security[^/]*|[^/]*\.security\.[^/]*)$/i.test(file)) return false;
  if (file === "TODO.md" || file === "README.md") return true;
  return /^(?:client|server|shared|workers|public|docs)\//.test(file);
}

function git(root: string, args: string[]): string {
  try {
    return execFileSync("git", ["-c", `safe.directory=${root}`, ...args], {
      cwd: root,
      encoding: "utf8",
      timeout: 30000,
      maxBuffer: 4 * 1024 * 1024,
      stdio: ["ignore", "pipe", "pipe"],
    }).trimEnd();
  } catch {
    throw new ReleaseFailure("CONSOLIDATED_GIT_PROOF_FAILED");
  }
}
function gitBytes(root: string, args: string[]): Buffer {
  try {
    return execFileSync("git", ["-c", `safe.directory=${root}`, ...args], {
      cwd: root,
      timeout: 30000,
      maxBuffer: 4 * 1024 * 1024,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch {
    throw new ReleaseFailure("CONSOLIDATED_GIT_PROOF_FAILED");
  }
}
function sha256(value: string | Buffer): string {
  return createHash("sha256").update(value).digest("hex");
}
export function assertReviewedPrivilegedInventory(value: string | Buffer): void {
  requireRelease(sha256(value) === APPROVED_PRIVILEGED_INVENTORY_SHA256, "UNREVIEWED_PRIVILEGED_INVENTORY_BYTES");
}
export function assertConsolidatedPackage(
  before: unknown,
  after: unknown
): void {
  const { scripts: oldScripts, ...oldMetadata } = record(before);
  const { scripts: newScripts, ...newMetadata } = record(after);
  requireRelease(
    isDeepStrictEqual(oldMetadata, newMetadata),
    "DEPENDENCY_OR_PACKAGE_METADATA_CHANGE"
  );
  const expected = {
    ...record(oldScripts),
    "check:stripe-payouts": "tsx scripts/check-stripe-payout-types.ts",
    "check:persona-continuity": "tsx scripts/check-persona-continuity-types.ts",
    "check:video-studio": "tsx scripts/check-video-studio-types.ts",
    "test:stripe-payouts":
      "vitest run --config vitest.stripe-payouts.config.ts",
    "test:persona-continuity":
      "vitest run --config vitest.persona-continuity.config.ts",
    "test:video-studio": "vitest run --config vitest.video-studio.config.ts",
    "check:consolidated-release":
      "tsx scripts/check-consolidated-release-types.ts",
    "test:consolidated-release":
      "vitest run --config vitest.consolidated-release.config.ts",
  };
  requireRelease(
    isDeepStrictEqual(expected, newScripts),
    "UNAPPROVED_PACKAGE_SCRIPT_CHANGE"
  );
}

/** New owner-approved feature consolidation; the completed one-time JWT controller remains immutable. */
export function checkConsolidatedCheckout(
  workspace: string,
  sha: string,
  ref: string,
  event: string,
  before: string,
  forced: string,
  protectedRef: string,
  scopeBase: string = before
): void {
  requireRelease(/^[a-f0-9]{40}$/.test(sha), "INVALID_RELEASE_SHA");
  requireRelease(
    ref === "refs/heads/main" && event === "push",
    "UNAPPROVED_CONSOLIDATED_TRIGGER"
  );
  requireRelease(/^[a-f0-9]{40}$/.test(before) && !/^0{40}$/.test(before) && before !== sha,
    "INVALID_RELEASE_BEFORE");
  requireRelease(forced === "false" && protectedRef === "true", "UNPROTECTED_OR_FORCED_PUSH");
  const root = realpathSync(workspace);
  requireRelease(
    root !== APP_ROOT && !root.startsWith(`${APP_ROOT}/`),
    "DEPLOYMENT_WORKSPACE_OVERLAPS_APPLICATION"
  );
  requireRelease(
    git(root, ["rev-parse", "--show-toplevel"]) === root &&
      git(root, ["rev-parse", "HEAD"]) === sha,
    "CONSOLIDATED_CHECKOUT_IDENTITY_MISMATCH"
  );
  requireRelease(/^[a-f0-9]{40}$/.test(scopeBase) && !/^0{40}$/.test(scopeBase), "INVALID_DEPLOYED_BASELINE");
  git(root, ["merge-base", "--is-ancestor", scopeBase, before]);
  git(root, ["merge-base", "--is-ancestor", before, sha]);
  requireRelease(
    git(root, ["status", "--porcelain", "--untracked-files=all"]) === "",
    "DIRTY_CONSOLIDATED_CHECKOUT"
  );
  for (const required of [
    CONSOLIDATED_SECURITY_BASELINE,
    ...Object.values(APPROVED_FEATURE_HEADS),
  ])
    git(root, ["merge-base", "--is-ancestor", required, sha]);
  // Examine every introduced commit relative to its first parent, including
  // merge resolutions and intermediate changes later reverted. NUL protects
  // spaces/newlines and --no-renames checks both old and new paths.
  const commits = git(root, ["rev-list", `${scopeBase}..${sha}`]).split("\n").filter(Boolean);
  const names = new Set<string>();
  for (const commit of commits) {
    const parents = git(root, ["rev-list", "--parents", "-n", "1", commit]).split(" ");
    requireRelease(parents.length >= 2, "ROOT_COMMIT_IN_RELEASE_RANGE");
    const paths = gitBytes(root, ["diff", "--no-renames", "--name-only", "-z", parents[1]!, commit]).toString("utf8").split("\0").filter(Boolean);
    for (const file of paths) {
      requireRelease(routineReleasePathAllowed(file), "SENSITIVE_OR_OUT_OF_SCOPE_PATH");
      if (file === "scripts/bodyCinemaPhaseAMigration.ts")
        requireRelease(sha256(gitBytes(root, ["show", `${commit}:${file}`])) === APPROVED_PHASE_A_CONTROLLER_SHA256,
          "UNAPPROVED_MIGRATION_CONTROLLER_CHANGE");
      if (file === "scripts/security-privileged-procedures.json")
        assertReviewedPrivilegedInventory(gitBytes(root, ["show", `${commit}:${file}`]));
      names.add(file);
    }
  }
  requireRelease(names.size > 0, "EMPTY_RELEASE_SCOPE");
  for (const file of names) {
    // A normal application deletion is allowed, but never followed through a symlink.
    const exists = git(root, ["ls-tree", "--full-tree", sha, "--", file]);
    if (!exists) continue;
    const meta = lstatSync(path.join(root, file));
    requireRelease(meta.isFile() && !meta.isSymbolicLink() && meta.nlink === 1,
      "UNSAFE_CONSOLIDATED_SOURCE_FILE");
    requireRelease(sha256(readFileSync(path.join(root, file))) === sha256(gitBytes(root, ["show", `${sha}:${file}`])),
      "CONSOLIDATED_SOURCE_BYTES_CHANGED");
  }
  if (names.has("server/services/localTrailerCut.ts")) {
    const localTrailerCut = readFileSync(
      path.join(root, "server/services/localTrailerCut.ts"),
      "utf8"
    );
    requireRelease(
      /localProofMode !== "1"\s*\|\|\s*environment\.NODE_ENV !== "test"\s*\|\|\s*enabled !== "1"/.test(
        localTrailerCut
      ) &&
        localTrailerCut.includes("LOCAL_TRAILER_CUT_CONFIGURATION_REJECTED") &&
        localTrailerCut.includes("CREATORVAULT_LOCAL_TRAILER_CUT_ENABLED"),
      "LOCAL_TRAILER_CUT_PRODUCTION_ENABLEMENT_FORBIDDEN"
    );
  }
  assertConsolidatedPackage(
    JSON.parse(
      git(root, ["show", `${CONSOLIDATED_SECURITY_BASELINE}:package.json`])
    ) as unknown,
    JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")) as unknown
  );
  for (const [file, hash] of Object.entries(APPROVED_MIGRATION_HASHES))
    requireRelease(
      sha256(readFileSync(path.join(root, file))) === hash,
      "APPROVED_MIGRATION_BYTES_CHANGED"
    );
  for (const [file, hash] of Object.entries(
    BODY_CINEMA_PHASE_A_MIGRATION_HASHES
  ))
    requireRelease(
      sha256(readFileSync(path.join(root, file))) === hash,
      "BODY_CINEMA_PHASE_A_MIGRATION_BYTES_CHANGED"
    );
  for (const file of [
    "server/_core/trpc.ts",
    "server/_core/authorizationPolicy.ts",
    "server/_core/authenticationRoutes.ts",
  ])
    requireRelease(
      sha256(readFileSync(path.join(root, file))) ===
        sha256(
          gitBytes(root, ["show", `${CONSOLIDATED_SECURITY_BASELINE}:${file}`])
        ),
      "CORE_AUTHENTICATION_BYTES_CHANGED"
    );
  const oldInventory = JSON.parse(
    git(root, [
      "show",
      `${CONSOLIDATED_SECURITY_BASELINE}:scripts/security-privileged-procedures.json`,
    ])
  ) as unknown;
  const actual = collectPrivilegedProcedurePaths(root);
  requireRelease(
    Array.isArray(oldInventory) &&
      oldInventory.every(
        item => typeof item === "string" && actual.includes(item)
      ),
    "PRIVILEGED_PROCEDURE_REMOVED_OR_UNGUARDED"
  );
  assertReviewedPrivilegedInventory(readFileSync(path.join(root, "scripts/security-privileged-procedures.json")));
  const expectedInventory = JSON.parse(
    readFileSync(
      path.join(root, "scripts/security-privileged-procedures.json"),
      "utf8"
    )
  ) as unknown;
  requireRelease(
    isDeepStrictEqual(actual, expectedInventory) &&
      actual.includes("personaVault.approveVideoChain") &&
      actual.includes("personaVault.reconcileVideoChainSegment"),
    "PRIVILEGED_INVENTORY_MISMATCH"
  );
  const entry = readFileSync(path.join(root, "server/_core/index.ts"), "utf8");
  requireRelease(
    entry.includes("registerAuthenticationRoutes(app)") &&
      !entry.includes("local_kingcam_6"),
    "DEVELOPMENT_LOGIN_REINTRODUCED"
  );
  for (const file of [
    "server/routers/personaVaultRouter.ts",
    "server/services/personaVaultContracts.ts",
    "server/services/governedPolloService.ts",
    "server/routers/governedPolloRouter.ts",
  ])
    requireRelease(
      !/OWNER_IDS|\[6,\s*33\]/.test(
        readFileSync(path.join(root, file), "utf8")
      ),
      "NUMERIC_OWNER_AUTHORITY_REINTRODUCED"
    );
}
