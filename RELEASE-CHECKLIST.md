# Before v0.1.0

Status: development preparation; no stable release or directory listing is claimed.

- [ ] Manage automirroring through a plugin service lifecycle instead of a separately configured autostart process.
- [ ] Add opt-in settings, a single-instance guard, event-stream reconnection, hotplug debouncing, and recheck lid state after the debounce.
- [ ] Test unplug/replug, suspend/resume, lid transitions, multiple external displays, mixed scaling and connector changes.
- [ ] Confirm compatibility with current stable Omarchy; capture a preview and demonstrate clean restoration of the stock display widget.
- [ ] Run `omarchy plugin validate .` and QML checks against the target shell.
- [ ] Verify installation, upgrade, disable, and removal in a disposable user session.
- [ ] Add a real preview image and record exact tested Omarchy/Hyprland versions.
- [ ] Review tracked files for account data and preserve upstream license notices.
- [ ] Set the release version only after these checks pass; tag the tested commit.
- [ ] Submit the repository to both directories and record submission links.

See README.md for the present development setup. Passing manifest validation alone does not establish runtime correctness.
