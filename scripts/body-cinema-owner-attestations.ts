/* Operator tool. Requires an authenticated admin session; the server rechecks the DB role.
 * The session cookie is read only from CV_SESSION_COOKIE, never printed or persisted.
 * Usage: CV_BASE_URL=https://... CV_SESSION_COOKIE='...' pnpm exec tsx scripts/body-cinema-owner-attestations.ts dry-run [offset]
 *        ... grant        (paste one creator ID or email per line, then a blank line)
 *        ... revoke ID
 */
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";

const base = (() => { try { return new URL(process.env.CV_BASE_URL || ""); } catch { throw new Error("A trusted HTTPS origin is required."); } })();
if ((base.protocol !== "https:" && !(base.protocol === "http:" && ["localhost", "127.0.0.1"].includes(base.hostname))) || base.username || base.password || base.pathname !== "/" || base.search || base.hash) throw new Error("A trusted HTTPS origin is required.");
const cookie = process.env.CV_SESSION_COOKIE;
if (!cookie || /[\r\n]/.test(cookie)) throw new Error("An authenticated administrator session is required.");

async function call(name: string, input: object, mutation: boolean): Promise<any> {
  const endpoint = new URL(`/api/trpc/bodyCinema.attestationAdmin.${name}`, base);
  const body = JSON.stringify({ json: input });
  if (!mutation) endpoint.searchParams.set("input", body);
  const response = await fetch(endpoint, { method: mutation ? "POST" : "GET", headers: { cookie: cookie!, ...(mutation ? { "content-type": "application/json" } : {}) }, ...(mutation ? { body } : {}), redirect: "error" });
  const result: any = await response.json();
  if (!response.ok || !result?.result?.data || !("json" in result.result.data)) throw new Error("The operation was rejected or unavailable; no details were logged.");
  return result.result.data.json;
}

async function main() {
  const mode = process.argv[2];
  if (mode === "dry-run" || mode === "list") {
    const offset = Number(process.argv[3] || 0);
    if (!Number.isSafeInteger(offset) || offset < 0) throw new Error("Invalid offset.");
    const result = await call("uncovered", { offset, limit: 100 }, false);
    stdout.write(`Uncovered existing creator accounts: ${result.total}; page offset ${result.offset}, limit ${result.limit}\n`);
    for (const creator of result.creators) stdout.write(`${creator.id}\t${creator.email || "(no email)"}\n`);
    if (result.offset + result.creators.length < result.total) stdout.write(`Next offset: ${result.offset + result.creators.length}\n`);
    return;
  }
  if (mode === "revoke") {
    const creatorId = Number(process.argv[3]);
    if (!Number.isSafeInteger(creatorId) || creatorId < 1) throw new Error("Invalid creator ID.");
    await call("revoke", { creatorId }, true);
    stdout.write("Attestation revoked; the next authorization check will deny that creator.\n");
    return;
  }
  if (mode !== "grant") throw new Error("Choose dry-run, list, grant, or revoke.");
  const rl = createInterface({ input: stdin, crlfDelay: Infinity });
  try {
    const input = rl[Symbol.asyncIterator]();
    stdout.write("Paste creator IDs or emails, one per line; submit a blank line to preview.\n");
    const tokens: string[] = [];
    while (true) {
      const next = await input.next();
      if (next.done || !next.value.trim()) break;
      tokens.push(next.value.trim());
      if (tokens.length > 500) throw new Error("At most 500 identifiers are allowed.");
    }
    const preview = await call("preview", { tokens }, true);
    stdout.write(`Resolved ${preview.creators.length} creators:\n`);
    for (const creator of preview.creators) stdout.write(`${creator.id}\t${creator.email || "(no email)"}\n`);
    stdout.write("This records OWNER ATTESTATIONS, not independently verified proof. Confirm that the attestations are complete and covered creators may render. Type I CONFIRM ATTESTATIONS DONE: ");
    const answer = await input.next();
    if (answer.done || answer.value.trim() !== "I CONFIRM ATTESTATIONS DONE") throw new Error("Cancelled; nothing was granted.");
    const result = await call("grant", { tokens, previewDigest: preview.previewDigest, confirmed: true }, true);
    stdout.write(`Recorded ${result.granted} creator attestations and the owner's render-readiness confirmation.\n`);
  } finally {
    rl.close();
  }
}
main().catch(() => { stderrSafe(); process.exitCode = 1; });
function stderrSafe() { process.stderr.write("Operation cancelled, rejected, or unavailable. No account or database details were logged.\n"); }
