import { execFileSync } from "node:child_process";
import { appendFileSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { checkConsolidatedCheckout } from "./consolidatedReleasePolicy";
import { assertVerifiedBaseline, type ReleaseState } from "./consolidatedReleaseRunner";

const project = path.resolve(import.meta.dirname, "..");
const identity = { ...process.env, GIT_AUTHOR_NAME: "Release test", GIT_AUTHOR_EMAIL: "release-test@invalid.example", GIT_COMMITTER_NAME: "Release test", GIT_COMMITTER_EMAIL: "release-test@invalid.example" };
function git(dir: string, args: string[], input?: string): string {
  return execFileSync("git", args, { cwd: dir, env: identity, input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], timeout: 120000 }).trim();
}
function commit(dir: string, file: string): string {
  git(dir, ["add", "--", file]);
  git(dir, ["commit", "-m", "synthetic release test"]);
  return git(dir, ["rev-parse", "HEAD"]);
}
function gate(dir: string, sha: string, before: string, forced = "false", protectedRef = "true", base = before): void {
  checkConsolidatedCheckout(dir, sha, "refs/heads/main", "push", before, forced, protectedRef, base);
}

describe("routine release on real synthetic Git history", () => {
  it("handles successive, batched and merge commits and rejects force, stale ancestry and full-range sensitive changes", () => {
    const fixture = mkdtempSync(path.join(tmpdir(), "cv-routine-history-"));
    const repo = path.join(fixture, "repo");
    git(project, ["clone", "--shared", "--", project, repo]);
    const base = git(repo, ["rev-parse", "HEAD"]);
    const file = "client/src/routine-release-test.txt";
    writeFileSync(path.join(repo, file), "one\n");
    const one = commit(repo, file);
    expect(() => gate(repo, one, base)).not.toThrow();
    appendFileSync(path.join(repo, file), "two\n");
    const two = commit(repo, file);
    expect(() => gate(repo, two, one)).not.toThrow();
    expect(() => gate(repo, two, one, "false", "true", base)).not.toThrow();
    expect(() => gate(repo, two, one, "true")).toThrow("UNPROTECTED_OR_FORCED_PUSH");
    expect(() => gate(repo, two, one, "false", "false")).toThrow("UNPROTECTED_OR_FORCED_PUSH");
    expect(() => gate(repo, two, base, "false", "true", one)).toThrow();
    expect(() => gate(repo, one, base)).toThrow("CONSOLIDATED_CHECKOUT_IDENTITY_MISMATCH");
    expect(() => gate(repo, two, "0".repeat(40))).toThrow("INVALID_RELEASE_BEFORE");
    expect(() => gate(repo, two, "f".repeat(40))).toThrow();
    expect(() => checkConsolidatedCheckout(repo, two, "refs/heads/work", "push", one, "false", "true")).toThrow("UNAPPROVED_CONSOLIDATED_TRIGGER");
    const tree = git(repo, ["rev-parse", "HEAD^{tree}"]);
    const side = git(repo, ["commit-tree", tree, "-p", two], "side branch\n");
    appendFileSync(path.join(repo, file), "merge result\n");
    const main = commit(repo, file);
    const mergeTree = git(repo, ["rev-parse", "HEAD^{tree}"]);
    const merge = git(repo, ["commit-tree", mergeTree, "-p", main, "-p", side], "merge\n");
    git(repo, ["update-ref", "HEAD", merge, main]);
    expect(() => gate(repo, merge, two)).not.toThrow();
    // A merge can hide a sensitive side-branch change from the final tree.
    // Construct the side tree in a separate index; retain that index and all objects.
    const packageFile = path.join(repo, "package.json");
    const indexEnv = { ...identity, GIT_INDEX_FILE: path.join(fixture, "side-index") };
    const indexGit = (args: string[]) => execFileSync("git", args, { cwd: repo, env: indexEnv, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }).trim();
    indexGit(["read-tree", merge]);
    const alteredBlob = git(repo, ["hash-object", "-w", "--stdin"], readFileSync(packageFile, "utf8") + "\n");
    indexGit(["update-index", "--cacheinfo", "100644", alteredBlob, "package.json"]);
    const badSideTree = indexGit(["write-tree"]);
    const badSide = git(repo, ["commit-tree", badSideTree, "-p", merge], "sensitive side change\n");
    appendFileSync(path.join(repo, file), "next main\n");
    const cleanMain = commit(repo, file);
    const cleanTree = git(repo, ["rev-parse", "HEAD^{tree}"]);
    const badMerge = git(repo, ["commit-tree", cleanTree, "-p", cleanMain, "-p", badSide], "merge discarding side change\n");
    git(repo, ["update-ref", "HEAD", badMerge, cleanMain]);
    expect(() => gate(repo, badMerge, merge)).toThrow("SENSITIVE_OR_OUT_OF_SCOPE_PATH");
    const original = readFileSync(packageFile, "utf8");
    appendFileSync(packageFile, "\n");
    commit(repo, "package.json");
    writeFileSync(packageFile, original);
    const reverted = commit(repo, "package.json");
    expect(() => gate(repo, reverted, badMerge)).toThrow("SENSITIVE_OR_OUT_OF_SCOPE_PATH");
    appendFileSync(path.join(repo, "drizzle/0026_body_cinema_candidate_lifecycle.sql"), "\n-- changed\n");
    const migration = commit(repo, "drizzle/0026_body_cinema_candidate_lifecycle.sql");
    expect(() => gate(repo, migration, reverted)).toThrow("SENSITIVE_OR_OUT_OF_SCOPE_PATH");
    appendFileSync(path.join(repo, "server/_core/authenticationRoutes.ts"), "\n// changed\n");
    const auth = commit(repo, "server/_core/authenticationRoutes.ts");
    expect(() => gate(repo, auth, migration)).toThrow("SENSITIVE_OR_OUT_OF_SCOPE_PATH");
    console.log(`Retained synthetic Git fixture: ${repo}`);
  }, 120000);

  it("requires matching live and disk stamp and a root-controller verified state", () => {
    const sha = "a".repeat(40);
    const stamp = { commit: sha, branch: "main", environment: "production" };
    const state: ReleaseState = { sha, phase: "verified", code: "CONSOLIDATED_RELEASE_VERIFIED" };
    expect(assertVerifiedBaseline(state, stamp, stamp, 200)).toBe(sha);
    expect(() => assertVerifiedBaseline(undefined, stamp, stamp, 200)).toThrow("CONSOLIDATED_BASELINE_NOT_VERIFIED");
    expect(() => assertVerifiedBaseline({ ...state, phase: "ready" }, stamp, stamp, 200)).toThrow("CONSOLIDATED_BASELINE_NOT_VERIFIED");
    expect(() => assertVerifiedBaseline(state, stamp, { ...stamp, commit: "b".repeat(40) }, 200)).toThrow("CONSOLIDATED_LIVE_RELEASE_MISMATCH");
    expect(() => assertVerifiedBaseline(state, stamp, stamp, 503)).toThrow("CONSOLIDATED_LIVE_RELEASE_MISMATCH");
  });
});
