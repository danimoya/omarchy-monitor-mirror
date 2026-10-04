# Monitor Mirror for Omarchy

Extend/Mirror controls and opt-in automatic external-display mirroring for laptops.

By **Daniel Moya** — [@danimoya](https://github.com/danimoya) · me@danimoya.com

**Development snapshot (0.1.0-dev).** Prepared for public development; not yet a supported release or approved directory listing. See [release checklist](RELEASE-CHECKLIST.md). This code does not change your running desktop merely by being cloned.

## Obtain the plugin

Once this repository is public:

```sh
omarchy plugin add https://github.com/danimoya/omarchy-monitor-mirror.git
```

Choose not to enable it until completing the setup below. Local source validation:

```sh
omarchy plugin validate .
```

## Development setup

Dependencies: Omarchy Quattro's display panel and monitor helpers, Quickshell, Hyprland, bash, socat, and the stock brightness/font/display utilities.

The plugin replaces `omarchy.monitor` and retains `danimoya.monitor`. Its Extend/Mirror controls appear when internal and external displays are available. Normal brightness, text sizing and scale controls are inherited from Omarchy.

1. Preserve any existing `danimoya.monitor` clone before installing.
2. Enable the plugin with `omarchy plugin enable danimoya.monitor`.
3. Check Extend/Mirror by mouse and keyboard.
4. Automatic mirroring is optional. Run `bash scripts/omarchy-user-monitor-automirror` in a terminal for development. Stop it with Ctrl+C. Do not launch a duplicate if your desktop already autostarts the helper.
5. For a deliberate persistent setup, add one `o.launch_on_start` entry pointing to the installed helper in your user Hyprland autostart.lua. Validate with `hyprctl reload` and `hyprctl configerrors`. The repo itself never changes that file.

## Removal

Stop any helper instance you started and remove its exact autostart entry if you added one. Disable/remove `danimoya.monitor` using Omarchy's plugin commands and verify the stock display panel returns. Select Extend if you want to undo the current mirror mode; plugin removal alone does not restore a saved monitor topology.

## Release scope

The panel is existing working local customization. Portable lifecycle management and the hardware test matrix remain outstanding; see RELEASE-CHECKLIST.md.

## Publishing and attribution

See [publisher account setup and directory workflow](PUBLISHING.md) and the [validation record](VALIDATION.md).

One root manifest identifies this plugin as `danimoya.monitor`. [Marketplace submission draft](MARKETPLACE-SUBMISSION.md) is intentionally incomplete until release checks pass. Submit the same public repository to [Omarchy Plugins](https://plugins.omarchy.org/publish.html) and [Omahub](https://omahub.dev/submit).

Source provenance and upstream credits are recorded in [NOTICE.md](NOTICE.md). MIT license; see [LICENSE](LICENSE). Report reproducible issues through this repository, including Omarchy and Hyprland versions and logs with personal information removed.
