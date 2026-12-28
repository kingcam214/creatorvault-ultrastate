Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Three full-read records for historical conversion and daily-engine route snapshots

The 075224 conversion snapshot was read in full in numbered chunks; the other two paths were each fully opened and compared byte-for-byte to it. A route declaration is not proof that a feature worked or was deployed.

# `backups/conversion-engine-20260509T075224Z/client/src/App.tsx` — 49,784 bytes
**UNVERIFIED historical route tree.** Application wrappers, header and Switch occur at `:484-492,814-832`; conversion command center is wired at `:137,632,723`, Greatest Show at `:637-655`, and VaultX routes/aliases at `:782-806`. Unlike the [later reviewed backup](./18_READ_RECORDS_20261228_lf.md), this snapshot has no daily-revenue command-center route. Two loyalty identifiers are imported twice (`:157-160,182-183,288-289`), a potential build error, and `/king/emma` has two different route components (`:588,673`); no historical build was tested. `/feed` is commented out (`:680`).

# `backups/conversion-engine-20260509T075353Z/client/src/App.tsx` — 49,784 bytes
**UNVERIFIED historical route tree.** Identical to the 075224 snapshot. It mounts conversion, Greatest Show and VaultX routes (`:632,637-655,782-806`), while daily-revenue command-center routes are absent. Loyalty identifiers are duplicated (`:157-160,182-183,288-289`) and `/king/emma` is declared for two components (`:588,673`); actual compilation and deployment were not established.

# `backups/daily-revenue-engine-20260509T085024Z/client/src/App.tsx` — 49,784 bytes
**UNVERIFIED historical route tree.** Identical to the 075224 conversion snapshot, despite this backup's daily-revenue name. Conversion is routed (`:632,723`), but the daily-revenue screen is not in this snapshot; a later backup adds it ([record](./18_READ_RECORDS_20261228_lf.md)). Duplicate loyalty import identifiers (`:157-160,182-183,288-289`) and differing same-path `/king/emma` declarations (`:588,673`) are source concerns only; no build was run.
