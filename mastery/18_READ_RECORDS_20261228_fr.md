Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for network management, Dominican registration, waitlist and business analysis

# Four full-file records

## `client/src/pages/EmmaNetwork.tsx` — 13,482 bytes, 355 lines

**Status: REAL retained management UI connected to admin-protected reads and CSV import; App mount and real records UNVERIFIED.** `App.tsx:85` imports the page, but no component route for it is shown; `/emma/network` uses `EmmaNetworkHome` (`App.tsx:192,452`). This page queries stats and creators, sends selected CSV text to the import mutation, and displays group counts and records (`:35-71,119-219,229-351`). The backend permits admin or king (`server/routers/emmaNetwork.ts:19-32,38-78`), whereas its client access check denies every logged-in role other than `admin`, including `king` (`:74-88`). Queries are initiated before this UI check. The cited 2,000+ network is static copy (`:110-116`); missing or failed statistics can become zero without an error state (`:35-37,119-175`). Import does not refetch displayed queries on success (`:40-47`), and if `csvFile.text()` throws before mutation there is no catch to reset `isUploading` (`:66-72`). The service's simple comma split cannot reliably parse its own quoted-comma example, and user/network inserts are separate ([service record](./18_READ_RECORDS_20261228_dl.md)). No CSV, account or database was touched.

## `client/src/pages/DominicanSector.tsx` — 8,427 bytes, 202 lines

**Status: REAL routed registration UI mixed with SIMULATED hierarchy statistics; data and signup UNVERIFIED.** `/dominican` mounts it (`client/src/App.tsx:187,493`). A logged-in user must type a name and WhatsApp number, but the request omits the name and sends the current user's ID, WhatsApp, city, tags and a note (`:24-32,64-111`). The server's `emma.create` is public and accepts any supplied numeric user ID, while `emma.getAll` is king-only (`server/routers.ts:529-545`). Thus the page's list query is not available to ordinary users under that contract, and an error can be rendered as an empty creator list (`:11-12,35-37,114-120`). A caller-supplied-ID write is a conditional authorization risk, not proof of abuse.

The page hardcodes coordinator, ambassador and recruiter counts (`:39-53,146-179`) and a 2,000+ header and 85% split (`:58-61,184-196`); they are not measured or proof of paid revenue. No registration, database access or disclosure was tested.

## `client/src/pages/KingWaitlist.tsx` — 7,666 bytes, 195 lines

**Status: REAL routed king-only waitlist management calls; actual approval and delivery UNVERIFIED.** `/king/waitlist` mounts it (`App.tsx:203,561`). It fetches entries, groups pending/approved/rejected, and submits status changes with success/failure toasts (`:9-53,63-190`). Both backend operations require `kingProcedure` (`server/routers.ts:471-480`); the update helper changes a status field (`server/db.ts:238-243`), with no invitation, notification or account activation shown in that path. An error in the list query is not separately rendered and can appear as zero entries (`:55-65`). No status was changed and no real waitlist was read.

## `client/src/pages/MarkCubanAgent.tsx` — 4,539 bytes, 41 lines

**Status: REAL routed model-request UI; quality and provider behavior UNVERIFIED.** `/mark-cuban-agent` mounts it (`App.tsx:204,573`). It sends a business description, parsed numeric revenue and a selected pitch-type string to the authenticated model-backed `evaluateBusiness` procedure (`:5-12,23-37`; `server/routers/markCubanAgent.ts:11-17`). This is model-generated text, not advice from the named person or proof of a real investment. The form's own examples such as `$10k MRR` are parsed by stripping non-digits, so that example sends 10 rather than 10,000 (`:29-33`); the backend calls the returned property `evaluation`, while the UI expects `analysis` and falls back to printing JSON (`:37`, backend `:17`). The mutation clears loading but does not show an error (`:11`). No model or financial service was called.
