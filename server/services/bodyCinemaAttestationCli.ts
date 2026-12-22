import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import bcrypt from "bcryptjs";
import { config as loadEnv } from "dotenv";
import { createPool, type RowDataPacket } from "mysql2/promise";
import { AttestationError, BodyCinemaCreatorAttestationService } from "./bodyCinemaCreatorAttestationService";

// Run from the exact retained release checkout, as root on the app server.
// Database credentials come from the existing private runtime environment file;
// the administrator's password is read interactively, never from argv or logs.
async function main(): Promise<void> {
  if (process.getuid?.() !== 0 || !process.stdin.isTTY || !process.stdout.isTTY) throw new AttestationError("INTERACTIVE_ROOT_REQUIRED");
  loadEnv({ path: "/root/creatorvault/.env" });
  if (!process.env.DATABASE_URL) throw new AttestationError("DATABASE_UNAVAILABLE");
  const pool = createPool(process.env.DATABASE_URL);
  let muted = false;
  const output = new Writable({ write(chunk, _encoding, done) { if (!muted) process.stdout.write(chunk); done(); } });
  const rl = createInterface({ input: process.stdin, output, terminal: true });
  try {
    const email = (await rl.question("Administrator email: ")).trim().toLowerCase();
    if (!email || email.length > 320) throw new AttestationError("AUTH_FAILED");
    const [rows] = await pool.execute<RowDataPacket[]>("SELECT id, role, password, is_active FROM users WHERE LOWER(email) = ? LIMIT 2", [email]);
    process.stdout.write("Administrator password: ");
    muted = true;
    let password = "";
    try { password = await rl.question(""); } finally { muted = false; process.stdout.write("\n"); }
    const row = rows.length === 1 ? rows[0] : null;
    const authorized = Boolean(row && Number(row.is_active) === 1 && ["king", "admin"].includes(row.role) && typeof row.password === "string" && await bcrypt.compare(password, row.password));
    password = "";
    if (!authorized) throw new AttestationError("AUTH_FAILED");
    const actor = Number(row!.id);
    const service = new BodyCinemaCreatorAttestationService(pool);
    const action = (await rl.question("Action (dry-run/grant/revoke): ")).trim().toLowerCase();
    if (action === "dry-run") {
      let offset = 0;
      do {
        const page = await service.listUncovered(actor, offset, 100);
        if (offset === 0) process.stdout.write(`Uncovered creators: ${page.total}\n`);
        for (const creator of page.creators) process.stdout.write(`${creator.id}\t${creator.email || "(no email)"}\n`);
        offset += page.creators.length;
        if (offset >= page.total || page.creators.length === 0) break;
      } while (true);
      return;
    }
    if (action !== "grant" && action !== "revoke") throw new AttestationError("INVALID_INPUT");
    const input = await rl.question("Creator IDs or emails, separated by commas or spaces: ");
    const tokens = input.split(/[\s,]+/).filter(Boolean);
    const preview = await service.preview(actor, tokens);
    if (action === "revoke" && preview.creators.length !== 1) throw new AttestationError("ONE_CREATOR_REQUIRED");
    process.stdout.write(`Review ${preview.creators.length} creator(s):\n`);
    for (const creator of preview.creators) process.stdout.write(`${creator.id}\t${creator.email || "(no email)"}\n`);
    if (action === "grant") {
      const confirmation = await rl.question("Type I CONFIRM OWNER ATTESTATIONS: ");
      const result = await service.grant(actor, tokens, preview.previewDigest, confirmation);
      process.stdout.write(`Attested creators: ${result.granted}\n`);
    } else {
      const confirmation = await rl.question("Type REVOKE THIS CREATOR: ");
      if (confirmation !== "REVOKE THIS CREATOR") throw new AttestationError("CONFIRMATION_REQUIRED");
      await service.revoke(actor, preview.creators[0].id);
      process.stdout.write("Attestation revoked.\n");
    }
  } finally {
    rl.close();
    await pool.end();
  }
}

main().catch(error => {
  const code = error instanceof AttestationError && /^[A-Z_]+$/.test(error.code) ? error.code : "OPERATION_FAILED";
  process.stderr.write(`BODY_CINEMA_ATTESTATION_${code}\n`);
  process.exitCode = 1;
});
