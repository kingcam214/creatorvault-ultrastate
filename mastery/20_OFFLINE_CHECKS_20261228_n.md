Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Isolated synthetic check of trailer assembler FFmpeg arguments

# Trailer assembler command — failed

The checked-in `server/services/trailerAssemblyService.ts:177-184` supplies `-c copy` and a video filter simultaneously. In a disposable local `/tmp` directory, FFmpeg 6.1.1 generated a one-second solid-color synthetic MP4, placed that same local file three times in a concat list, then ran the same concat, stream-copy and scale/pad argument combination. It exited **218**, emitted **“Filtering and streamcopy cannot be used together”**, and created no nonempty output. No creator media, network, database, live app, server or provider was used.

This demonstrates that argument combination fails on the local FFmpeg version; it does not prove this helper is mounted or that a particular production trailer attempted it. Source search found no direct server reference to this service at the pinned commit. Segment extraction also ignores its child process exit status (`:198-226`), but this isolated command did not test those processes.
