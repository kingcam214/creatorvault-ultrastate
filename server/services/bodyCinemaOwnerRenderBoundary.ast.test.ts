import { readFileSync } from "node:fs";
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
function isAwaited(c: ts.CallExpression) { return ts.isAwaitExpression(c.parent); }

// This is a named partial inventory, not a proof that other paths are safe.
// In particular, direct shared/editor/trailer calls below remain unguarded.
describe("known Body Cinema and shared render sinks (partial inventory)", () => {
  it("tracks protected dispatches and explicitly records unguarded generic callers", () => {
    const inventory = [
      ["routers/bodyCinemaRouter.ts", "startGuardedBodyCinemaRender", 1],
      ["routers/bodyCinemaRouter.ts", "startRender", 0],
      ["services/bodyCinemaRenderBoundary.ts", "startRender", 1],
      ["services/bodyCinemaCandidateLifecycle.ts", "renderBodyCinemaHd", 1],
      ["services/creationDirector.ts", "renderVerifiedSourcePreservingMaster", 1],
      ["services/creationDirector.ts", "submitGovernedPolloJob", 1],
      ["routers/governedPolloRouter.ts", "submitGovernedPolloJob", 1],
      ["routers/realEditorRouter.ts", "startRender", 2], // UNGUARDED
      ["routers/trailerRouter.ts", "startRender", 1], // UNGUARDED
    ] as const;
    for (const [file, sink, count] of inventory) expect(calls(parse(file), sink), `${file}:${sink}`).toHaveLength(count);
    for (const file of ["routers/realEditorRouter.ts", "routers/trailerRouter.ts"]) {
      for (const call of calls(parse(file), "startRender")) expect(call.arguments).toHaveLength(1);
    }
    const engine = parse("services/realRenderEngine.ts");
    const callback = calls(method(engine, "runRender"), "beforeRender");
    expect(callback).toHaveLength(1);
    expect(isAwaited(callback[0])).toBe(true);
    expect(ts.isIfStatement(callback[0].parent.parent.parent)).toBe(true); // optional: generic calls are not protected
  });
  it("requires ordered awaited checks at HD admission, worker and legacy dispatch", () => {
    const hd = parse("services/bodyCinemaCandidateLifecycle.ts");
    const admission = method(hd, "executeHdRender"), worker = method(hd, "runHdRender");
    const admissionChecks = calls(admission, "assertRenderAllowed");
    const workerChecks = calls(worker, "assertRenderAllowed");
    const workerSinks = calls(worker, "renderBodyCinemaHd");
    expect(admissionChecks).toHaveLength(1);
    expect(workerChecks).toHaveLength(1);
    expect(workerSinks).toHaveLength(1);
    expect([...admissionChecks, ...workerChecks].every(isAwaited)).toBe(true);
    expect(admissionChecks[0].getStart()).toBeLessThan(calls(admission, "compileBodyCinemaHdRecipe")[0].getStart());
    expect(workerChecks[0].getStart()).toBeLessThan(workerSinks[0].getStart());
    const boundary = method(parse("services/bodyCinemaRenderBoundary.ts"), "startGuardedBodyCinemaRender");
    expect(calls(boundary, "resolveOwnedRenderSource")).toHaveLength(2);
    const checks = calls(boundary, "assertRenderAllowed");
    expect(checks).toHaveLength(2);
    expect(checks.every(isAwaited)).toBe(true);
    const dispatch = calls(boundary, "startRender");
    expect(dispatch).toHaveLength(1);
    expect(dispatch[0].arguments).toHaveLength(2);
    expect(checks[0].getStart()).toBeLessThan(dispatch[0].getStart());
    expect(calls(parse("routers/bodyCinemaRouter.ts"), "startGuardedBodyCinemaRender").every(isAwaited)).toBe(true);
  });
  it("preserves the conditional Creation Director and governed checks without declaring generic paths covered", () => {
    const director = method(parse("services/creationDirector.ts"), "renderSourcePreservingCreationPlan");
    const check = calls(director, "assertRenderAllowed");
    expect(check).toHaveLength(1);
    expect(isAwaited(check[0])).toBe(true);
    expect(check[0].getStart()).toBeLessThan(calls(director, "renderVerifiedSourcePreservingMaster")[0].getStart());
    const governed = method(parse("services/governedPolloService.ts"), "submitGovernedPolloJob");
    const checks = calls(governed, "assertRenderAllowed");
    expect(checks).toHaveLength(1);
    expect(isAwaited(checks[0])).toBe(true);
    expect(checks[0].getStart()).toBeLessThan(calls(governed, "submitGovernedVaceLightingJob")[0].getStart());
  });
});
