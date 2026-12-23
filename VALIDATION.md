# Validation record

Updated on 2026-12-23 against Omarchy `4.6.1-1` (Hyprland + Quickshell).

- `omarchy plugin validate .`: passed.
- `node tests/aspect-fit.test.js`: passed (EDID physical aspect-ratio matching, distinct aspect grouping, resolution filtering, aspect labels, `snapDisplay` / `dropDisplay` ghost & normalized placement, non-overlap checks, and position formatting).
- `bash -n scripts/omarchy-monitor-best-fit` and `bash -n scripts/omarchy-user-monitor-automirror`: passed.
- Visual render of the framed monitor position canvas (with subtle grid, coordinate labels, staged layout state, and Reset/Apply footer) passed with zero plugin QML errors.
- Source scan: no access tokens, refresh tokens, private keys, or machine-specific home paths/monitor serials detected in tracked source.
- Live runtime verification (2026-12-22): `danimoya.monitor` and `omarchy-monitor-best-fit` verified against dual-display laptop + 21:9 ultrawide setup.

Remaining before a tagged release: portable service lifecycle for automirroring, fresh-account install/removal check, preview images, and the hardware matrix in [RELEASE-CHECKLIST.md](RELEASE-CHECKLIST.md).
