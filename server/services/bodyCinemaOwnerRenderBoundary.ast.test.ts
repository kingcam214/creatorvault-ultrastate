import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const server = path.resolve(import.meta.dirname, "..");
function parse(file: string) { return ts.createSourceFile(file, readFileSync(path.join(server, file), "utf8"), ts.ScriptTarget.Latest, true); }
function walk(n: ts.Node, visit: (node: ts.Node) => void) { visit(n); n.forEachChild(c => walk(c, visit)); }
function calls(n: ts.Node, name: string): ts.CallExpression[] {
  const found: ts.CallExpression[] = [];
  walk(n, node => { if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === name) found.push(node); });
  return found;
}
function method(source: ts.SourceFile, name: string): ts.Node {
  let found: ts.Node | undefined;
  walk(source, node => { if ((ts.isMethodDeclaration(node) || ts.isFunctionDeclaration(node)) && node.name?.getText(source) === name) found = node; });
  if (!found) throw new Error(`Missing ${name} in ${source.fileName}`);
  return found;
}
function awaited(c: ts.CallExpression) { return ts.isAwaitExpression(c.parent); }
function productionFiles(dir = server): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return productionFiles(file);
    return entry.isFile() && /\.tsx?$/.test(file) && !/\.(test|spec|d)\.tsx?$/.test(file) ? [path.relative(server, file)] : [];
  });
}

describe("owner-attestation render boundary", () => {
  it("requires the shared check at FFmpeg admission and worker before source access", () => {
    const engine = parse("services/realRenderEngine.ts");
    const admission = method(engine, "startRender"), worker = method(engine, "runRender"), checks = method(engine, "checkRenderSources");
    expect(calls(checks, "resolveOwnedRenderSource")).toHaveLength(1);
    expect(calls(checks, "assertRenderAllowed")).toHaveLength(1);
    expect(calls(checks, "assertRenderAllowed").every(awaited)).toBe(true);
    expect(calls(admission, "checkRenderSources")).toHaveLength(1);
    expect(calls(admission, "checkRenderSources")[0].getStart()).toBeLessThan(calls(admission, "runRender")[0].getStart());
    const workerChecks = calls(worker, "checkRenderSources");
    expect(workerChecks).toHaveLength(2);
    expect(workerChecks.every(awaited)).toBe(true);
    expect(workerChecks[0].getStart()).toBeLessThan(calls(worker, "fetchToLocal")[0].getStart());
    expect(calls(worker, "beforeRender")).toHaveLength(0);
  });
  it("retains HD admission and worker checks", () => {
    const hd = parse("services/bodyCinemaCandidateLifecycle.ts");
    const admission = method(hd, "executeHdRender"), worker = method(hd, "runHdRender");
    const checks = [...calls(admission, "assertRenderAllowed"), ...calls(worker, "assertRenderAllowed")];
    expect(checks).toHaveLength(2);
    expect(checks.every(awaited)).toBe(true);
    expect(calls(worker, "assertRenderAllowed")[0].getStart()).toBeLessThan(calls(worker, "renderBodyCinemaHd")[0].getStart());
  });
  it("checks the automatic existing-footage proof before download and frame extraction", () => {
    const proof = method(parse("services/bodyCinemaExistingMediaProofService.ts"), "runBodyCinemaExistingMediaPreProviderProof");
    const checks = calls(proof, "assertRenderAllowed"), resolutions = calls(proof, "resolveOwnedRenderSource");
    expect(checks).toHaveLength(2);
    expect(resolutions).toHaveLength(2);
    expect(checks.every(awaited)).toBe(true);
    expect(checks[0].getStart()).toBeLessThan(calls(proof, "downloadSource")[0].getStart());
    expect(checks[1].getStart()).toBeLessThan(calls(proof, "buildFrameEvidence")[0].getStart());
  });
  it("fails for unreviewed source-bearing dispatches, including newly added calls", () => {
    // This is deliberately a conservative, incomplete sink vocabulary, not a proof
    // that a passing scan could discover every dynamic invocation or new API.
    // Known Remotion, provider and frame-proof sinks must be secured, not waived.
    const unreviewed = new Set(["renderMedia", "renderStill", "renderWithRemotion", "renderMarketingStill", "renderVerifiedSourcePreservingMaster", "submitGovernedPolloJob", "buildFrameEvidence", "extractFrameToPublicImage", "extractFramesFromVideo"]);
    const engineCallers = new Map([
      ["services/bodyCinemaRenderBoundary.ts", ["input.creatorId"]],
      ["routers/realEditorRouter.ts", ["creatorId", "creatorId"]],
      ["routers/trailerRouter.ts", ["Number(ctx.user.id)"]],
    ]);
    const violations: string[] = [];
    for (const file of productionFiles()) {
      const source = parse(file);
      const aliases = new Map<string, string>();
      walk(source, node => {
        if (ts.isImportSpecifier(node)) aliases.set(node.name.text, (node.propertyName || node.name).text);
      });
      const engineCalls: ts.CallExpression[] = [];
      walk(source, node => {
        if (!ts.isCallExpression(node)) return;
        const expression = node.expression;
        const local = ts.isIdentifier(expression) ? expression.text : ts.isPropertyAccessExpression(expression) ? expression.name.text : "";
        const name = aliases.get(local) || local;
        if (unreviewed.has(name)) violations.push(`${file}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1} ${name}`);
        if (name === "startRender") engineCalls.push(node);
      });
      const allowed = engineCallers.get(file) || [];
      if (engineCalls.length !== allowed.length || engineCalls.some((call, i) => call.arguments.length !== 2 || call.arguments[1].getText(source) !== allowed[i])) {
        if (engineCalls.length || allowed.length) violations.push(`${file}: unexpected startRender dispatch`);
      }
    }
    expect(violations, `Unreviewed render/proof dispatches:\n${violations.join("\n")}`).toEqual([]);
  });
});
