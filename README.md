# Monitor Mirror & Best-Fit for Omarchy

EDID physical aspect-ratio auto-adapt resolution intelligence, quick aspect-ratio switcher, Extend/Mirror controls, and opt-in automatic external-display mirroring for laptops.

By **Daniel Moya** — [@danimoya](https://github.com/danimoya) · me@danimoya.com

**Development snapshot (0.1.0-dev).** Prepared for public development; not yet a supported release or approved directory listing. See [release checklist](RELEASE-CHECKLIST.md). This code does not change your running desktop merely by being cloned.

## What it adds to the Omarchy display panel

- **EDID physical aspect-ratio intelligence (`Model.js`, `Panel.qml`):**
  - Reads the monitor's physical dimensions (`physicalWidth` / `physicalHeight` in mm) and computes `aspectMismatch()` so displays that advertise distorted modes (e.g., an ultrawide 21:9 monitor advertising a 4K 16:9 mode) prefer modes that match the real panel geometry (`3440×1440` instead of stretched `3840×2160`).
  - Groups available modes by distinct aspect ratio (`32:9`, `21:9`, `2:1`, `16:9`, `16:10`, `4:3`) via `aspectModeOptions()` and marks the physical match (`★`).
  - Adds quick one-click **aspect-ratio fit pills** and a **Best fit** action link right inside the display panel.
- **CLI best-fit helper (`scripts/omarchy-monitor-best-fit`):**
  - `omarchy-monitor-best-fit [--monitor NAME]` — print the best-fit `WIDTHxHEIGHT@RATE` mode
  - `omarchy-monitor-best-fit --list` — JSON array of top mode per distinct aspect ratio (physical match first)
  - `omarchy-monitor-best-fit --apply` — apply the best physical aspect match via `omarchy hyprland monitor resolution`
  - `omarchy-monitor-best-fit --cycle` — cycle through distinct aspect-ratio candidates
- **Interactive Monitor Position Canvas (`Panel.qml`, `Model.js`):**
  - Framed, grid-backed position canvas inside the bar display panel with room on all four sides to drag monitors left, right, above, or below each other with the mouse.
  - Shows a live snapped drop-preview ghost while dragging and per-monitor logical `(x, y)` coordinates.
  - Stages changes in-canvas so you can adjust freely and click **Apply** to commit once via `omarchy-hyprland-monitor-layout` (or **Reset** / `Esc` to discard).
- **Extend/Mirror controls & optional hotplug helper (`scripts/omarchy-user-monitor-automirror`):**
  - Extend/Mirror controls in the display panel when internal and external displays are present, plus optional automatic laptop mirroring on external display hotplug.

## Obtain the plugin

```sh
omarchy plugin add https://github.com/danimoya/omarchy-monitor-mirror.git
```

Choose not to enable it until completing the setup below. Local source validation:

```sh
omarchy plugin validate .
```

## Development setup

Dependencies: Omarchy's display panel and monitor helpers (tested on Omarchy 4.6.1-1), Quickshell, Hyprland, `jq`, `bash`, `socat`, and the stock brightness/font/display utilities.

The plugin replaces `omarchy.monitor` and retains `danimoya.monitor`. Normal brightness, text sizing, refresh rate, and scale controls are inherited from Omarchy.

1. Preserve any existing `danimoya.monitor` clone before installing.
2. Enable the plugin with `omarchy plugin enable danimoya.monitor`.
3. Optionally install `scripts/omarchy-monitor-best-fit` into `~/.local/bin/` for CLI or keybinding use (`--apply` / `--cycle`).
4. Check Best fit, aspect-ratio pills, and Extend/Mirror by mouse and keyboard.
5. Automatic mirroring is optional. Run `bash scripts/omarchy-user-monitor-automirror` in a terminal for development. Stop it with Ctrl+C. Do not launch a duplicate if your desktop already autostarts the helper.
6. For a deliberate persistent setup, add one `o.launch_on_start` entry pointing to the installed helper in your user Hyprland `autostart.lua`. Validate with `hyprctl reload` and `hyprctl configerrors`. The repo itself never changes that file.

## Removal

Stop any helper instance you started and remove its exact autostart entry if you added one. Disable/remove `danimoya.monitor` using Omarchy's plugin commands and verify the stock display panel returns. Select Extend if you want to undo the current mirror mode; plugin removal alone does not restore a saved monitor topology.

## Development & tests

```sh
node tests/aspect-fit.test.js
bash -n scripts/omarchy-monitor-best-fit
bash -n scripts/omarchy-user-monitor-automirror
omarchy plugin validate .
```

## Release scope

The panel and best-fit helper are working local customizations. Portable lifecycle management and the hardware test matrix remain outstanding; see [RELEASE-CHECKLIST.md](RELEASE-CHECKLIST.md).

## Publishing and attribution

See [publisher account setup and directory workflow](PUBLISHING.md) and the [validation record](VALIDATION.md).

One root manifest identifies this plugin as `danimoya.monitor`. [Marketplace submission draft](MARKETPLACE-SUBMISSION.md) is intentionally incomplete until release checks pass. Submit the same public repository to [Omarchy Plugins](https://plugins.omarchy.org/publish.html) and [Omahub](https://omahub.dev/submit).

Source provenance and upstream credits are recorded in [NOTICE.md](NOTICE.md). MIT license; see [LICENSE](LICENSE). Report reproducible issues through this repository, including Omarchy and Hyprland versions and logs with personal information removed.
