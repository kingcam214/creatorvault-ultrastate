Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Harmless shell reproduction of historical build pipeline exit-status masking

# `build_vps.sh` pipeline behavior

The file uses `set -e` at `:2` but does not set `pipefail`; the server build and client build each pipe their output through `tail` (`:7-13,19-21`), then the script restarts every PM2 process (`:24-26`). A local synthetic shell test, not the script itself, ran `false | tail -5` under `set -e`: execution continued and exited 0. The same synthetic pipeline under `set -e -o pipefail` stopped with exit 1. Thus, if the left-hand build command fails and `tail` succeeds, this standalone script can continue to its restart rather than fail at that pipeline. This does not establish that this script is currently used by the consolidated release, that the actual build failed, or that production was affected. No PM2 command, build, server or network operation was run.
