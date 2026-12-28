Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical runner and autosync operations scripts

All four entries are **READ; REAL tracked operations code / execution and current installation UNVERIFIED**. Nothing was applied, executed against production, deployed, installed or registered; historical instructions are not authorization in the current task.

# `ops/install-no-ssh-key-github-runners.sh` — 2,649 bytes

Installer requires root and a production runner registration token, downloads/extracts a runner archive if needed, can remove existing runner config, re-register with `--replace`, and installs/starts a root runner service (`:25-73`). It can install PM2 globally (`:33`). Therefore it is not a read-only inspector and was not run. Sensitive lines `:10-11` are `PROD_TOKEN` and `PREVIEW_TOKEN` variable references/defaults; `:38` is a function-local token variable reference, not a copied value. `:53` tolerates failure removing old registration, and `:67` tolerates a failed status command; the final completion log is not proof of a working release.

# `ops/no-private-key-workflows.patch` — 10,393 bytes

A historical patch proposing self-hosted production and preview runners rather than GitHub-held VPS SSH keys (`:1-25,160-184`). Its production replacement builds in the runner workspace, then runs `rsync -a --delete` into the application directory excluding only selected paths including `.git`, `node_modules`, `.env`, logs, uploads and tmp (`:77-86,135-147`), installs dependencies and invokes deployment (`:151-159`); other server-only data not excluded could be removed if absent from the workspace. It also proposes preview sync with deletion (`:241-263`). This is a patch file, not proof it was applied and not the current workflow. It was not applied.

# `ops/patch_vps_autosync_deploy_on_pull.py` — 2,701 bytes

Writes a backup and patches `/root/git_autosync_v2.sh` to install dependencies, build and deploy after a successful fast-forward, using a temporary directory lock (`:3-34,49-76`). It is a mutating historical server script and was not run. **Failure-status bug:** the proposed shell function captures `$?` after the `if` statement rather than directly from the failed subshell (`:20-33`), so a false condition with no executed branch yields status zero; a separate synthetic local shell check confirmed a child exit 37 is captured as zero. It would log and return the wrong exit code on this path, and its caller also suppresses the function's nonzero result (`:64`). An alert is still called; this source defect does not establish that the script was installed or caused an actual production failure.

# `ops/repair-github-vps-deploy-access.sh` — 1,633 bytes

Requires root, instructs use of short-lived runner registration tokens and calls the installer (`:4-35`). It changes runner services indirectly; this audit did not run it. Masked `:27` contains placeholder-shaped `PROD_TOKEN` and `PREVIEW_TOKEN` examples; no token value was retained or used. Its claim the workflow should run after repair (`:35`) is not a current runner-health or deployment check.
