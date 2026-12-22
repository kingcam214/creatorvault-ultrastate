import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Any change to either fixed-key legacy writer requires a fresh review here.
const fixedWriters = new Map([
  ["server/routers/cloneCommandRouter.ts", "f2ce84aac62433c494cc25227ba0de94faa26ce7d2bd35e043f6f7fc6a85a3e7"],
  ["server/routers/polloRouter.ts", "68e1be525f3311f4272ca9119cde7703d0dc235676a506135e5caf4328eed109"],
]);
const trustedStore = "server/services/bodyCinemaCreatorAttestationService.ts";
const sourceExtensions = /\.(?:[cm]?[jt]sx?|py|sh|ya?ml)$/i;
const testFile = /(?:^|\/)[^/]+\.(?:test|spec)\.[^.]+$/i;

function violations(file: string, source: string): string[] {
  const mentionsTable = /\bplatform_settings\b/i.test(source);
  const mentionsReservedKey = /body_cinema_attestation(?::creator:|_event:)/i.test(source);
  if (!mentionsTable && !mentionsReservedKey) return [];
  if (file === trustedStore) return [];
  const expected = fixedWriters.get(file);
  if (!expected || mentionsReservedKey) return [file];
  const actual = createHash("sha256").update(source).digest("hex");
  return actual === expected ? [] : [file];
}

function sourceFiles(directory: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...sourceFiles(file));
    else if (entry.isFile() && sourceExtensions.test(file) && !testFile.test(file)) found.push(file);
  }
  return found;
}

describe("Body Cinema attestation forgery guard", () => {
  it("permits only the reviewed store and the two unchanged fixed-key writers", () => {
    const roots = ["client", "server", "shared", "workers", "scripts", ".github/workflows"];
    const topLevel = readdirSync(".", { withFileTypes: true })
      .filter(entry => entry.isFile() && sourceExtensions.test(entry.name) && !testFile.test(entry.name))
      .map(entry => entry.name);
    const files = [...topLevel, ...roots.flatMap(sourceFiles)];
    const findings = files.flatMap(file => violations(file.replaceAll("\\", "/"), readFileSync(file, "utf8")));
    expect(findings).toEqual([]);
    const image = readFileSync("server/routers/cloneCommandRouter.ts", "utf8");
    const video = readFileSync("server/routers/polloRouter.ts", "utf8");
    expect(image).toContain("VALUES ('KINGCAM_HERO_IMAGE_URL', ?, ?)");
    expect(video).toContain("VALUES ('KINGCAM_HERO_VIDEO_URL', ?, CURRENT_TIMESTAMP)");
  });
  it("flags new table access, reserved prefixes, and modifications to a reviewed writer", () => {
    expect(violations("server/services/newWriter.ts", "INSERT INTO platform_settings VALUES (?)")).toHaveLength(1);
    expect(violations("server/services/newWriter.ts", "body_cinema_attestation:creator:")).toHaveLength(1);
    expect(violations("server/services/newWriter.ts", "body_cinema_attestation_event:")).toHaveLength(1);
    const oldWriter = readFileSync("server/routers/cloneCommandRouter.ts", "utf8");
    expect(violations("server/routers/cloneCommandRouter.ts", oldWriter + "\n// changed")).toHaveLength(1);
  });
});
