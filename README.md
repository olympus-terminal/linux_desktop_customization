# Dark Glass — A Transparent Desktop Environment for GNOME/Ubuntu

A complete, portable desktop theme where every application layer is transparent black glass. Desktop wallpapers show through the terminal, file manager, and code editor. Built for Ubuntu 24.04 + GNOME Shell 46 on X11.

![concept](https://img.shields.io/badge/theme-dark_glass-000000?style=flat-square) ![platform](https://img.shields.io/badge/platform-Ubuntu_24.04-E95420?style=flat-square) ![de](https://img.shields.io/badge/DE-GNOME_46-4A86CF?style=flat-square)

## What You Get

- **Terminal** — GNOME Terminal with 42% transparent black background, green text (`rgb(150,213,162)`)
- **File manager** — Nemo with true-black surfaces at 82% compositor opacity, wallpaper visible through every window
- **Code editor** — VS Code with vibrancy + glass extensions, alpha-channel backgrounds on all surfaces
- **Wallpapers** — 11 dark sci-fi cityscapes (Midjourney v7 + Topaz upscale), one per workspace; the auto-switching daemon is included but off by default ([why](#desktop-freezes-when-switching-workspaces))
- **Freeze recovery** — `unfreeze-shell` restarts a hung GNOME Shell from a text console or SSH, with windows left open
- **Terminal focus fallback** — a terminal window is the default focus target: when you close an app or video, or switch workspace, and focus would land on the empty desktop, the most recently used terminal on that workspace gets focus (keyboard at its prompt)
- **Hotkeys** — Ctrl+1…0 jump to workspaces 1–10, Ctrl+Space opens a terminal, Super+T tiles windows (full table below)
- **Long-command notifications** — a desktop notification when a terminal command that ran 60 s or longer finishes
- **Voice dictation** — local, GPU-accelerated speech-to-text that types into the focused terminal
- **System** — Yaru-dark theme, `prefer-dark` color scheme, consistent green accent (`#96d5a2`) throughout

## Dependencies

### Tested Versions (known-good)

| Component | Version | Package |
|-----------|---------|---------|
| **OS** | Ubuntu 24.04.4 LTS | — |
| **Kernel** | 6.17.0-35-generic | — |
| **GNOME Shell** | 46.0 | `gnome-shell 46.0-0ubuntu6~24.04.14` |
| **Mutter** | 46.2 | `mutter-common 46.2-1ubuntu0.24.04.15` |
| **GTK3** | 3.24.41 | `libgtk-3-0t64 3.24.41-4ubuntu1.3` |
| **GTK4** | 4.14.5 | `libgtk-4-1 4.14.5+ds-0ubuntu0.10` |
| **X11 session** | x11 | — |
| **GPU driver** | NVIDIA 580.159.03 | — |
| **Bash** | 5.2.21 | — |

### Required Packages

```bash
sudo apt install gnome-shell gnome-terminal nemo wmctrl xdotool x11-utils libnotify-bin
```

| Package | Version | Purpose |
|---------|---------|---------|
| `gnome-terminal` | 3.52.0 | Terminal with transparency support |
| `nemo` | 6.0.2 | File manager (glass effect target) |
| `wmctrl` | 1.07 | Workspace detection for wallpaper daemon |
| `xdotool` | 3.20160805.1 | Window search for nemo-glass opacity wrapper |
| `x11-utils` | 7.7+6 | Provides `xprop` for setting window opacity |
| `libnotify-bin` | 0.8.3 | `notify-send` for long-command notifications |

### GNOME Shell Extensions

Installed via `apt` on Ubuntu (or from [extensions.gnome.org](https://extensions.gnome.org) on other distros):

```bash
sudo apt install gnome-shell-extension-desktop-icons-ng gnome-shell-extension-appindicator gnome-shell-extension-ubuntu-dock
```

| Extension | Version | Package | Required? |
|-----------|---------|---------|-----------|
| `ding@rastersoft.com` (Desktop Icons NG) | 47.0.9 | `gnome-shell-extension-desktop-icons-ng 46+really47.0.9-1ubuntu5` | Yes — without it, no desktop icons; with it, the CSS `:not(.desktopwindow)` fix is critical |
| `tiling-assistant@ubuntu.com` | 46 | Ships with Ubuntu 24.04 | Optional — window tiling |
| `ubuntu-appindicators@ubuntu.com` | 58 | `gnome-shell-extension-appindicator 58-1ubuntu24.04.1` | Optional — system tray |
| `ubuntu-dock@ubuntu.com` | 90 | `gnome-shell-extension-ubuntu-dock 90ubuntu3` | Optional — dock |
| `focus-terminal-on-close@drn2` | 2 | Ships in `configs/focus-terminal-on-close@drn2/`, installed by `restore.sh` step 6e | Optional — terminal is the focus fallback |

**Focus Terminal On Close.** Acts when focus is on nothing or on the desktop window (after closing a window, or on a workspace switch), or when the focused window was just closed and GNOME moved focus to a non-terminal window. It then focuses the most recently used terminal on the active workspace. It does nothing in the Overview, on the lock screen, within 500 ms of a click (so clicking a desktop icon still works), or on a workspace with no terminal. Edit `TERMINAL_CLASSES` in `extension.js` to add other terminal programs. On this machine `disable-user-extensions` was `true`, which silently blocked every user extension; `restore.sh` clears it. GNOME loads a new extension only at login. To reload it, log out and back in, or press Alt+F2, type `r` and press Enter. Do not use `killall -3 gnome-shell`: systemd treats SIGQUIT as a crash (core dump, then the "session failed" screen).

After installing, enable:
```bash
gnome-extensions enable ding@rastersoft.com
gnome-extensions enable tiling-assistant@ubuntu.com
gnome-extensions enable ubuntu-appindicators@ubuntu.com
gnome-extensions enable ubuntu-dock@ubuntu.com
```

### VS Code (optional)

| Component | Version |
|-----------|---------|
| VS Code | 1.125.0 (x64) |
| `illixion.vscode-vibrancy-continued` | 1.1.81 |
| `s-nlf-fh.glassit` | 0.2.6 |
| `piousdeer.adwaita-theme` | 1.1.0 |
| `ms-python.python` | 2026.4.0 |
| `ms-python.vscode-pylance` | 2026.2.1 |
| `ms-python.debugpy` | 2026.6.0 |
| `ms-python.vscode-python-envs` | 1.36.0 |
| `ms-vscode-remote.remote-ssh` | 0.124.0 |
| `ms-vscode-remote.remote-ssh-edit` | 0.87.0 |
| `ms-vscode.remote-explorer` | 0.5.0 |

The theme extensions (`vscode-vibrancy-continued`, `glassit`, `adwaita-theme`) are required for the glass effect. The Python and Remote SSH extensions are development tools — install only if needed.

```bash
# Theme extensions only:
code --install-extension illixion.vscode-vibrancy-continued
code --install-extension s-nlf-fh.glassit
code --install-extension piousdeer.adwaita-theme

# All extensions:
cat configs/vscode-extensions.txt | xargs -L1 code --install-extension
```

---

## Quick Start

### Prerequisites

- Ubuntu 22.04+ or any GNOME 42-46 distro on X11 (Wayland partial — see Compatibility)
- VS Code (optional — skip if not using it)
- `restore.sh` now installs required packages, extensions, and coding fonts automatically

### Automated Install

```bash
git clone https://github.com/olympus-terminal/linux_desktop_customization.git
cd linux_desktop_customization
chmod +x restore.sh
./restore.sh --dry-run   # preview what will be changed
./restore.sh             # apply everything
```

Then log out and back in, or restart GNOME Shell: `killall -HUP gnome-shell`

### What `restore.sh` Does

| Step | Action | Files touched |
|------|--------|---------------|
| 0a | Install system dependencies (apt) | `gnome-terminal`, `nemo`, `wmctrl`, `xdotool`, `x11-utils`, `libnotify-bin` |
| 0b | Install + enable GNOME Shell extensions | `ding`, `tiling-assistant`, `ubuntu-appindicators`, `ubuntu-dock` |
| 0c | Install coding fonts (apt) | `fonts-jetbrains-mono`, `fonts-firacode`, `fonts-cascadia-code`, `fonts-hack` |
| 1 | GTK3 dark-glass CSS | `~/.config/gtk-3.0/gtk.css` |
| 2 | VS Code settings + extensions | `~/.config/Code/User/settings.json` |
| 3 | Nemo glass wrapper script | `~/.local/bin/nemo-glass` |
| 4 | Wallpaper switching daemon (not started) | `~/Documents/desktops/workspace-wallpapers-fast.sh` |
| 5 | Autostart entry for the daemon, switched off | `~/.config/autostart/workspace-wallpapers.desktop` |
| 6 | Shortcut prerequisites: conda `gsettings` fix, window tiler script | `~/.bashrc`, `~/.profile`, `~/.local/bin/gnome-window-tiler` |
| 6b | Long-command notifications | `~/.config/bash/long-command-notify.bash`, `~/.bashrc` |
| 6c | Freeze recovery command | `~/.local/bin/unfreeze-shell` |
| 6d | Voice dictation (copied only if absent) | `~/Documents/Dictation/` |
| 6e | Focus Terminal On Close extension; clears `disable-user-extensions` | `~/.local/share/gnome-shell/extensions/focus-terminal-on-close@drn2/`, `org.gnome.shell` gsettings |
| 7 | dconf databases (terminal, theme, Nemo, WM, extensions, background, keybindings) | dconf user database |
| 8 | Wallpaper images (11 PNGs, ~119 MB) | `~/Documents/desktops/MJ7-Topaz/light-processed-dark20/` |
| 9 | System no-suspend override (needs sudo) | `/etc/dconf/db/local.d/00-no-suspend` |
| 10 | Custom dark-glass icons | `~/.local/share/icons/` |
| 11 | Wallpaper processing tools | `~/Documents/desktops/*.py`, `*.sh` |
| 12 | Check shortcuts (`check-hotkeys.sh`) | none |

### Manual / Selective Install

Pick the pieces you want:

**Theme only** (no wallpapers, no Nemo glass):
```bash
dconf load /org/gnome/desktop/interface/ < configs/gnome-desktop-interface.dconf
dconf load /org/gnome/terminal/ < configs/gnome-terminal.dconf
```

**VS Code only**:
```bash
cp configs/vscode-settings.json ~/.config/Code/User/settings.json
cat configs/vscode-extensions.txt | xargs -L1 code --install-extension
```

**Nemo glass only**:
```bash
cp configs/gtk-3.0-gtk.css ~/.config/gtk-3.0/gtk.css
cp configs/nemo-glass ~/.local/bin/nemo-glass && chmod +x ~/.local/bin/nemo-glass
dconf load /org/nemo/ < configs/nemo.dconf
# Launch with: nemo-glass [folder]
```

**Wallpapers only**:
```bash
mkdir -p ~/Documents/desktops/MJ7-Topaz/light-processed-dark20
cp wallpapers/*.png ~/Documents/desktops/MJ7-Topaz/light-processed-dark20/
cp configs/workspace-wallpapers-fast.sh ~/Documents/desktops/
chmod +x ~/Documents/desktops/workspace-wallpapers-fast.sh
cp configs/workspace-wallpapers.desktop ~/.config/autostart/
# Test: ~/Documents/desktops/workspace-wallpapers-fast.sh --test
```

---

## Keyboard Shortcuts

All shortcuts are GNOME settings stored in `configs/gnome-keybindings.dconf`. No extra daemon is involved.

| Keys | Action | Source |
|------|--------|--------|
| Ctrl+1 … Ctrl+9, Ctrl+0 | Switch to workspace 1–9, 10 | `wm/keybindings` |
| Ctrl+Shift+← / → | Previous / next workspace | `wm/keybindings` |
| Ctrl+Shift+Alt+← / → / ↑ / ↓ | Move window to adjacent workspace | `wm/keybindings` |
| Super+Shift+PgUp / PgDn | Move window to adjacent workspace | `wm/keybindings` |
| Ctrl+Space | Open GNOME Terminal | custom keybinding `spotlight-term` |
| Super+T | Cycle window tiling (full, halves, quarters) | custom keybinding → `gnome-window-tiler` |
| Ctrl+Shift+4 | Screenshot | `shell/keybindings` |
| Ctrl+Alt+4 | Screenshot UI | `shell/keybindings` |
| Ctrl+Alt+5 | Window screenshot | `shell/keybindings` |
| Ctrl+Shift+D | Detach the current GNOME Terminal tab into its own window | `terminal/legacy/keybindings` |

Super+Up/Down/Left/Right tiling comes from the Tiling Assistant extension, which is why the native `maximize`, `unmaximize` and `toggle-tiled-*` bindings are empty. Super+L lock is unbound on purpose (it triggers the NVIDIA VT-switch freeze). Ctrl+5…0 need the fixed 11 workspaces (`dynamic-workspaces=false`), also set in this file.

GNOME Terminal ships with no key for Detach Terminal. Left unbound, Ctrl+Shift+D reaches the shell as Ctrl+D (end of input), so bash exits and the tab closes; binding it to `detach-tab` makes the terminal catch the keys first.

### Check shortcuts after every update

```bash
./check-hotkeys.sh        # report: gsettings backend, drift from the saved file, tiler script
./check-hotkeys.sh --fix  # reload the saved shortcuts if any drifted
```

### Why shortcuts seemed to vanish after updates

System updates did not reset these shortcuts. Every snapshot of the settings database (Nov 2025, Sep 2026) held the same bindings. The real cause was a conda trap:

- `~/miniconda3/bin/gsettings` comes first on `PATH`. Conda's GLib has no dconf module, so that `gsettings` falls back to a private keyfile (`~/.config/glib-2.0/settings/keyfile`) that GNOME never reads.
- Reading from it returns GNOME's *defaults*, so shortcuts look "wiped" (for example, screenshots back on the Print key, which a compact keyboard doesn't have).
- Writing to it reports success but changes nothing on the desktop. AI agents and setup scripts that ran `gsettings set` from a conda shell "fixed" shortcuts that never took effect, then blamed the update. One such repair also disabled xbindkeys, which really did remove Ctrl+Space.

The fix is one line in `~/.bashrc` and `~/.profile` (restore.sh adds it):

```bash
export GIO_EXTRA_MODULES=/usr/lib/x86_64-linux-gnu/gio/modules
```

It lets conda's `gsettings` (in base and every env) load the system dconf module. `check-hotkeys.sh` warns if the trap comes back or if the orphaned keyfile exists.

### Saving shortcut changes

To capture changes after editing shortcuts in Settings, re-dump the five paths (`org/gnome/desktop/wm/keybindings`, `org/gnome/mutter/keybindings`, `org/gnome/shell/keybindings`, `org/gnome/settings-daemon/plugins/media-keys`, `org/gnome/terminal/legacy/keybindings`) into `configs/gnome-keybindings.dconf`, replacing your home path with `@HOME@`.

---

## Long-Command Notifications

When a command typed in the terminal runs for 60 s or longer, a desktop notification appears as it finishes: "Done after 4m 12s" or "Failed (exit 1) after 4m 12s", with the command line and its folder. Useful for rsyncs, builds, training runs and anything else you leave running in another workspace.

- Quiet for Ctrl+C (exit 130) and Ctrl+Z (148): you were at the terminal anyway.
- Quiet for programs you sit inside (`claude`, `codex`, `ssh`, `vim`, `less`, `mpv`, `tmux`, ...); aliases count by the program they run, so `cl` is ignored as `claude`.
- Time spent at the prompt before pressing Enter is not counted; neither is time spent tab-completing.
- `configs/long-command-notify.bash`, installed to `~/.config/bash/` and sourced at the end of `~/.bashrc`. It uses a `DEBUG` trap and the `PROMPT_COMMAND` array (bash 5.1+) and keeps VTE's own prompt hook.

Change the threshold or ignore list by setting these before the `source` line in `~/.bashrc`:

```bash
LONGCMD_NOTIFY_SECS=120
LONGCMD_NOTIFY_IGNORE="claude codex ssh vim less mpv tmux"
```

---

## Voice Dictation

`dictation/` holds the hands-free dictation app: it listens, detects speech with Silero VAD, transcribes on the GPU with faster-whisper (`large-v3-turbo`) and types the plain text into the focused terminal. `dictation/README.md` has the full option list. `restore.sh` copies it to `~/Documents/Dictation` if nothing is there yet. It needs its packages installed once:

```bash
sudo apt install xdotool xclip portaudio19-dev
conda create -n tts-app python=3.10 -y
conda activate tts-app
pip install -r ~/Documents/Dictation/requirements.txt
```

Then run it, and stop it with Ctrl+C or `pkill -f hands_free.py`:

```bash
conda activate tts-app
~/Documents/Dictation/dictate-handsfree.sh --list-devices
~/Documents/Dictation/dictate-handsfree.sh -d "Your Mic Name"
```

To choose a microphone every time, set `SOTTO_AUDIO_DEVICE` instead of passing `-d`. To add your own spellings without publishing them, put them in `vocabulary.local.txt`, which git ignores.

---

## Absorbed Repositories

Three separate repositories now live here, each with its full commit history:

| Folder | Formerly | What it is |
|---|---|---|
| `dictation/` | `sotto-scribe` (earlier `voice-dictation`, `voice-to-text-gpu`) | The voice dictation app. Its CI runs from `.github/workflows/` |
| `ghost_terminal/` | `ghost_terminal` | A self-contained desktop pack with its own `install.sh` and about 290 MB of extra wallpapers, plus the full freeze investigation in `CompositorUnfreeze/` |
| `workspace-wallpapers/` | `workspace-wallpapers` | The original wallpaper switcher and its tools |

`restore.sh` and `configs/` are the current setup, and `restore.sh` installs only the `dictation/` folder from this table. The switcher copies in `ghost_terminal/` and `workspace-wallpapers/` are kept as history and also ship switched off. To see one project's history: `git log -- dictation/`. A full clone is now about 500 MB.

---

## How Each Layer Works

### 1. System Theme

Dark mode everywhere via `prefer-dark` color scheme + Yaru-dark GTK theme. The dconf databases set:

| Setting | Value |
|---------|-------|
| GTK theme | `Yaru-dark` |
| Icon/cursor theme | `Yaru` |
| Color scheme | `prefer-dark` |
| Fonts | Ubuntu Sans 11 (UI), Ubuntu Sans Bold 11 (titlebar), Ubuntu Sans Mono 13 (mono) |
| Font rendering | rgba subpixel, slight hinting |
| Clock | 24h with date |

GNOME extensions used: DING (desktop icons), tiling-assistant, ubuntu-appindicators, ubuntu-dock.

### 2. GNOME Terminal

Black background with 42% transparency (compositor-rendered). Green foreground text matches the accent color. Standard 16-color palette.

| Setting | Value |
|---------|-------|
| Background | `rgb(0,0,0)`, 42% transparent |
| Foreground | `rgb(150,213,162)` |
| Size | 96x42 |
| Theme colors | custom (overridden) |

### 3. Nemo File Manager — Dark Glass

Two components work together:

**GTK3 CSS** (`~/.config/gtk-3.0/gtk.css`) — Sets all window surfaces to true black `#000000`. This is a global GTK3 override, so it affects all GTK3 apps. The key constraint is the `:not(.desktopwindow)` selector that prevents the DING desktop overlay from going opaque (see Troubleshooting).

**nemo-glass wrapper** (`~/.local/bin/nemo-glass`) — Launches Nemo and runs a background watcher that applies `_NET_WM_WINDOW_OPACITY` (82% opacity) on all Nemo windows via `xprop`. The watcher polls every 0.5s and self-terminates when Nemo exits. Opacity is configurable:
```bash
NEMO_GLASS_OPACITY=0.75 nemo-glass ~/Documents
```

To make `nemo-glass` the default file manager, set it in your `.desktop` file associations or launch via the alias.

### 4. Workspace Wallpapers

A bash daemon (`workspace-wallpapers-fast.sh`) polls `wmctrl` at 50ms intervals to detect workspace switches and sets the wallpaper via `gsettings`. Images from the wallpaper directory are assigned to workspaces in alphabetical order.

The daemon does **not** start at login: `~/.config/autostart/workspace-wallpapers.desktop` ships with `X-GNOME-Autostart-enabled=false`, because its wallpaper writes are the likely trigger of a GNOME Shell freeze. See [Desktop freezes when switching workspaces](#desktop-freezes-when-switching-workspaces) before turning it on.

**Using your own wallpapers**: Replace the images in `~/Documents/desktops/MJ7-Topaz/light-processed-dark20/` with your own. Any `.jpg`, `.jpeg`, `.png`, `.bmp`, or `.tiff` files work. They're assigned to workspaces alphabetically — rename with numeric prefixes (e.g. `01-morning.png`, `02-night.png`) to control the order.

**Custom wallpaper directory**: Edit the `DEFAULT_BASE_DIR` and `IMAGE_DIR` variables in the script, or pass `--image-dir`:
```bash
./workspace-wallpapers-fast.sh --fast-poll --image-dir ~/Pictures/my-wallpapers
```

### 5. VS Code

Three extensions create the transparency stack:

| Extension | Role |
|-----------|------|
| `vscode-vibrancy-continued` | Blurs the window background for a frosted-glass effect |
| `glassit` | Sets window-level opacity (alpha 230/255) |
| `adwaita-theme` | Native GTK integration for consistent theming |

The `settings.json` overrides nearly every VS Code surface color with alpha-channel hex values (`#00000094` = black at ~58% opacity, `#00000000` = fully transparent). Widgets and menus use `#1e1e1ee6` (mostly opaque) for readability.

Token colors: green strings (`#85ff85`), cyan keywords (`#55ffff`), signature green functions (`#96d5a2`), muted comments (`#5c6370`).

**Note**: After installing `vscode-vibrancy-continued`, VS Code will prompt you to allow custom CSS injection. You must click "Allow" and restart VS Code.

---

## Compatibility

### Tested On

- Ubuntu 24.04 LTS, GNOME Shell 46.0, X11, NVIDIA RTX 4080 (driver 580)

### Should Work On

- Ubuntu 22.04+ / Fedora 38+ / any GNOME 42-46 distro on X11
- Any GPU with compositing support
- Displays of any resolution (wallpapers are 6513x1832 and 4096x1152 panoramics optimized for ultrawide; GNOME will zoom/crop for standard displays)

### Wayland Limitations

- **nemo-glass**: The `xprop`-based opacity wrapper requires X11. On Wayland, Nemo will render with the dark CSS but without transparency. A Wayland alternative would need a compositor-specific opacity rule (e.g. Mutter window rules or Sway/Hyprland `opacity` directives).
- **Wallpaper daemon**: `wmctrl` requires X11. On Wayland, replace with `gdbus` workspace monitoring.

### Adapting for Other Distros

- **Non-Ubuntu GTK themes**: Replace `Yaru-dark` / `Yaru` with your distro's dark theme in `configs/gnome-desktop-interface.dconf`. The glass effect comes from the CSS and compositor opacity, not the GTK theme itself.
- **Non-GNOME desktops**: The wallpaper daemon, GTK CSS, and Nemo wrapper are GNOME/GTK-specific. For KDE/Plasma, the transparency approach is completely different (use Kvantum themes + Plasma window rules).
- **Cinnamon**: Nemo is Cinnamon's native file manager, so the glass wrapper works. Replace GNOME-specific dconf paths with Cinnamon equivalents.

---

## Customization Guide

### Changing the Accent Color

The signature green (`rgb(150, 213, 162)` / `#96d5a2`) appears in three places:

1. **Terminal foreground**: `configs/gnome-terminal.dconf` — change `foreground-color`
2. **GTK3 selection highlight**: `configs/gtk-3.0-gtk.css` — change `rgba(150, 213, 162, 0.30)` in the selection rules
3. **VS Code**: `configs/vscode-settings.json` — change `functions` in `editor.tokenColorCustomizations` and the selection/hover colors in `workbench.colorCustomizations`

### Adjusting Transparency Levels

| Layer | Where | Default |
|-------|-------|---------|
| Terminal | `configs/gnome-terminal.dconf` — `background-transparency-percent` | 42% |
| Nemo | `NEMO_GLASS_OPACITY` env var or edit `OPACITY` in `configs/nemo-glass` | 0.82 (82%) |
| VS Code | `configs/vscode-settings.json` — `glassit.alpha` (0-255) | 230 |
| VS Code surfaces | Alpha channel in hex colors (`94` = 58%, `e6` = 90%, `00` = 0%) | varies |

### Using Different Wallpapers

Drop images into the wallpaper directory. The daemon assigns them to workspaces in alphabetical order. For best results:
- Use dark/moody images (light wallpapers clash with the dark glass)
- Match your display resolution or go larger (GNOME will zoom to fit)
- Use `.png` or `.jpg` under 50 MB per file
- Keep total image count to your number of workspaces or fewer

---

## Samsung G9 over HDMI on NVIDIA

The desktop runs on a Samsung Odyssey G9 (LC49G95T, 49-inch, 32:9) connected by HDMI to the laptop's RTX 4080 (NVIDIA proprietary driver, X11). DisplayPort does not work on this laptop. Over HDMI the monitor's EDID is unreliable, so X is told the monitor is always on HDMI-0 and is given a saved copy of its EDID. Everything for this lives in `display/`.

```bash
./display/install.sh --check     # what is installed, and does it match the repo (no sudo)
sudo ./display/install.sh        # install; backs up anything it replaces to <file>.bak-<timestamp>
```

| File | Installed to | Why |
|---|---|---|
| `display/xorg.conf.d/20-samsung-static-edid.conf` | `/etc/X11/xorg.conf.d/` | `ConnectedMonitor HDMI-0`, `CustomEDID`, `UseHotplugDetection FALSE`, software I2C at 100 kHz |
| `display/xorg.conf.d/10-no-dpms.conf` | `/etc/X11/xorg.conf.d/` | no X blanking or DPMS: waking the monitor over HDMI can hang |
| `display/samsung_lc49g95t.edid` | `/etc/X11/` (only if missing) | the monitor's 256-byte EDID, serial number blanked. Preferred mode 3840x1080; 5120x1440 is not in it |
| `configs/00-no-suspend` + `display/dconf/locks/00-no-lock-screen` | `/etc/dconf/db/local.d/` | no sleep, idle blanking or lock screen, and locked so nothing turns them back on. Locking the screen switches VT, and the HDMI renegotiation on the way back can freeze both X servers |
| `display/apt/51unattended-upgrades-no-nvidia` | `/etc/apt/apt.conf.d/` | unattended-upgrades never installs NVIDIA packages (see below) |
| `display/apt/99nvidia-reboot-warning` | `/etc/apt/apt.conf.d/` | after any apt run, a banner if the driver now needs a reboot |
| `display/nvidia-driver-check` | `/usr/local/bin/` | compares the loaded kernel module with the installed libraries |

**Never let the NVIDIA driver update under a running desktop.** An NVIDIA update replaces the libraries at once but leaves the old kernel module loaded until reboot. The next program that opens the GPU (mpv, a browser, or GNOME Shell itself) fails with `NVRM: API mismatch` in `journalctl -k`, and the display freezes. Ubuntu's unattended-upgrades does exactly this in the background, so `display/apt/51unattended-upgrades-no-nvidia` blacklists the NVIDIA packages; other security updates still install automatically. Update NVIDIA by hand and reboot straight after:

```bash
sudo apt update && sudo apt upgrade && sudo reboot
```

The video aliases check first, so a pending driver change stops them before they open the GPU:

```bash
alias mw='nvidia-driver-check --quiet && env -u __EGL_VENDOR_LIBRARY_DIRS mpv --hwdec=nvdec --vo=gpu-next ...'
```

## Troubleshooting

### Display froze when a video (or any GPU program) started

Check `journalctl -k -b -1 | grep "API mismatch"` (`-b -1` is the previous boot). If it is there, the NVIDIA driver was updated without a reboot (see [Samsung G9 over HDMI on NVIDIA](#samsung-g9-over-hdmi-on-nvidia)). A reboot loads the matching module. Run `./display/install.sh --check` to confirm the apt guards are installed.

### Black screen on the G9 after a reboot, but the text console works

Because X is told the monitor is always connected, X starts and sets a mode even when the monitor is not answering, so the logs look normal. Check whether the kernel saw the monitor at boot:

```bash
journalctl -k -b | grep -E "Samsung LC49G95T|Cannot find any crtc"
```

A line naming `Samsung LC49G95T (HDMI-0)` means the monitor answered; `Cannot find any crtc or sizes`, or no Samsung line, means it did not. After a GPU hang, the monitor's HDMI input has stayed in that state across two reboots and then come back with no config change. What brought it back was not recorded. First thing to try: turn the monitor off at the power switch or wall for about 30 seconds, check that its input is HDMI, then reboot the laptop. Do not change the X config to chase this: the same config works once the monitor answers.

### Alt shortcuts do the wrong thing (Ctrl+Alt+4 opens a terminal, windows won't move)

The external keyboard is in Mac mode, where the key labeled Alt sends Super. Ctrl+Alt+4 then arrives as Ctrl+Super+4 (Ubuntu dock: new window of the 4th dock app, Terminal), and Ctrl+Shift+Alt+arrows arrive as Ctrl+Shift+Super+arrows, which are unbound. The mode is stored in the keyboard, so it follows the keyboard between machines (it happened after the AK820 was used on a Jetson). Switch the keyboard back to Windows mode. To confirm, run `xinput test <keyboard id>` (ids from `xinput list`) and press left Alt: keycode 64 is Alt, 133 is Super.

### A shortcut stopped working, or an agent says it set one but nothing changed

Run `./check-hotkeys.sh`. If it reports that `gsettings` does not see the real settings, open a new terminal (or add the `GIO_EXTRA_MODULES` line above) and try again. If it reports drift, run `./check-hotkeys.sh --fix`. See [Why shortcuts seemed to vanish after updates](#why-shortcuts-seemed-to-vanish-after-updates).

### Desktop freezes when switching workspaces

**Symptom**: the screen stops responding during or right after a workspace switch, and stays frozen. Text consoles (Ctrl+Alt+F3) and SSH still work.

**Likely cause**: the wallpaper daemon. It changes the wallpaper setting on every switch. Both freezes after the September 2026 rewrite came at the end of a burst of switches, about one per 3,000 wallpaper changes. Thread states from the October 30 hang showed the shell's main thread blocked on a futex while its `dconf worker` thread spun at 100% CPU. Reading the GJS and GLib source points to a lock-order deadlock between garbage collection and GSettings change notifications. No backtrace has confirmed this. Memory is not the explanation: shell memory leveled off in a test of 33 wallpaper changes, at about 45 KB per change after the first pass. Making the daemon event-driven and debounced in September stopped an older storm of writes, but did not remove this risk.

**What this repo does**: the daemon is installed but stays off at login, and the current wallpaper stays on every workspace. Whether that ends the freezes is still being tested: no freeze has been seen since it was turned off on October 30, 2026, but the old rate was only about one every 18 days.

**If it freezes anyway**, don't reboot:

```bash
# At the machine: Ctrl+Alt+F3, log in, then
unfreeze-shell
# From another computer:
ssh -t <user>@<hostname>.local .local/bin/unfreeze-shell
```

It does nothing if the shell is answering. If the shell is hung, it saves diagnostics to `~/gnome-shell-hangs/`, offers a core dump (needs sudo; Ctrl+C skips it), and restarts the shell with SIGINT so windows stay open and the "Oh no" screen should not appear. `unfreeze-shell --check` only reports. X11 only. The SIGINT restart has been tested on dummy systemd units, not yet on a real hung shell.

**To turn per-workspace wallpapers on anyway**, accepting the freeze risk:

```bash
sed -i 's/^X-GNOME-Autostart-enabled=false/X-GNOME-Autostart-enabled=true/' ~/.config/autostart/workspace-wallpapers.desktop
setsid ~/Documents/desktops/workspace-wallpapers-fast.sh --fast-poll >/dev/null 2>&1 &
```

Check `Exec=` in that file first: the path in it is absolute (see the agent notes below).

### Black desktop — wallpaper is invisible

**Symptom**: Desktop is solid black. Wallpaper briefly flashes when GNOME Shell restarts but goes black again.

**Cause**: The GTK3 CSS rule `window.background { background-color: #000000 }` applies to the DING (Desktop Icons NG) extension's overlay window, painting it opaque black over the wallpaper.

**Fix**: Ensure all `window.background` rules in `~/.config/gtk-3.0/gtk.css` use the `:not(.desktopwindow)` exclusion:
```css
window.background:not(.desktopwindow) { background-color: #000000; }
```

**Diagnosis**: Run `pkill gjs` to kill DING. If the wallpaper appears and then goes black when DING respawns (~2 seconds), this is the issue.

### Wallpaper flashes then goes black

**Symptom**: When switching workspaces, the new wallpaper appears for an instant then the screen goes black.

**Cause**: The wallpaper daemon is using `dconf write` instead of `gsettings set`. GNOME Shell 46 monitors gsettings via D-Bus; raw dconf writes apply momentarily but the gsettings layer reasserts its (different) value.

**Fix**: The daemon must use `gsettings set org.gnome.desktop.background picture-uri` and `picture-uri-dark`.

### No wallpaper renders at all (even from GNOME Settings)

**Symptom**: Every wallpaper attempt results in black. Even the GNOME Settings > Appearance panel shows black.

**Cause**: Rapid wallpaper changes (e.g. daemon writing at 50ms intervals during boot) cancel GNOME Shell's image loading pipeline. The error `Failed to open sliced image: Operation was cancelled` appears in the journal. The background rendering actor gets stuck.

**Fix**: Restart GNOME Shell (safe — windows stay open):
```bash
killall -HUP gnome-shell
```

**Prevention**: The daemon should not re-set the wallpaper on every poll cycle. It should only write when the workspace actually changes or when the current wallpaper doesn't match the expected one.

### VS Code vibrancy not working

After installing `vscode-vibrancy-continued`, VS Code will show a warning about custom CSS modifications. You must:
1. Click "Allow" on the notification
2. Restart VS Code completely
3. If it still doesn't work, run VS Code with `--enable-features=UseOzonePlatform` or check that your compositor supports blur

### Nemo opens without transparency

- Ensure you're launching via `nemo-glass`, not plain `nemo`
- Check that `xdotool` and `xprop` are installed
- Verify compositing is enabled: `xprop -root | grep -i composite`
- On Wayland, the `xprop` approach won't work (see Compatibility section)

---

## File Reference

```
linux_desktop_customization/
  README.md                              # this file
  restore.sh                             # automated installer (supports --dry-run)
  configs/
    gtk-3.0-gtk.css                      # GTK3 dark-glass CSS (Nemo + all GTK3 apps)
    vscode-settings.json                 # VS Code settings with transparency
    vscode-extensions.txt                # VS Code extension list
    nemo-glass                           # Nemo transparency wrapper script
    workspace-wallpapers-fast.sh         # per-workspace wallpaper daemon
    workspace-wallpapers.desktop         # XDG autostart for wallpaper daemon (shipped off)
    unfreeze-shell                       # recover a hung GNOME Shell from a console or SSH
    gnome-keybindings.dconf              # workspace/window/screenshot/terminal shortcuts, Super+T tiler
    gnome-window-tiler                   # Super+T window tiling script
    long-command-notify.bash             # notify when a long terminal command finishes
  dictation/                             # hands-free voice dictation app (full history)
  ghost_terminal/                        # earlier desktop pack and freeze investigation (full history)
  workspace-wallpapers/                  # original wallpaper switcher (full history)
  .github/workflows/                     # dictation tests
  check-hotkeys.sh                       # verify shortcuts after updates (--fix reloads them)
    gnome-terminal.dconf                 # terminal profile (colors, transparency, size)
    gnome-desktop-interface.dconf        # system theme, fonts, color scheme
    gnome-desktop-background.dconf       # wallpaper settings
    gnome-wm.dconf                       # window manager prefs (workspaces, titlebar)
    gnome-extensions.dconf               # GNOME Shell extension settings
    nemo.dconf                           # Nemo file manager preferences
    00-no-suspend                        # system dconf override (disable sleep, screensaver, lock screen)
  display/                               # Samsung G9 over HDMI on NVIDIA, and driver-update guards
    install.sh                           # sudo ./install.sh to install; --check to compare with the system
    nvidia-driver-check                  # loaded kernel module vs installed libraries (used by mw and apt)
    samsung_lc49g95t.edid                # static EDID for the G9 (serial blanked)
    xorg.conf.d/                         # 20-samsung-static-edid.conf, 10-no-dpms.conf
    dconf/locks/00-no-lock-screen        # locks the lock-screen settings in 00-no-suspend
    apt/                                 # unattended-upgrades NVIDIA blacklist, post-apt reboot warning
  fonts/
    install_coding_fonts_linux.sh        # installs JetBrains Mono, Fira Code, etc.
  wallpapers/                            # 11 dark sci-fi cityscape PNGs (~119 MB total)
    *.png
  wallpaper-tools/                       # pipeline for sourcing/processing new wallpapers
    wallpaper_scraper.py                 # scrape wallpaper sources
    targeted_scraper.py                  # targeted scraping for specific styles
    analyze_wallpapers.py                # analyze image properties
    preview_and_filter.py                # preview and select candidates
    darken_wallpapers.py                 # darken images to match theme
    process_topaz_light.py               # Topaz lighting post-processing
    reduce_brightness.sh                 # brightness reduction pass
    workspace-wallpapers.sh              # original wallpaper daemon (legacy)
    workspace-wallpaper-switcher.sh      # alternate switcher variant
    debug-workspace.sh                   # daemon debugging helper
    test-workspace.sh                    # daemon test harness
  icons/
    install-icons.sh                     # dark-glass icon installer
    MIDJOURNEY-PROMPTS.md                # prompts used to generate the icons
```

## For AI Agents Implementing This

If you are a Claude or other AI agent helping a user install this theme:

1. **Check prerequisites first**: Run `gnome-shell --version` to confirm GNOME 42-46, and `echo $XDG_SESSION_TYPE` to confirm X11 vs Wayland. If Wayland, warn about the limitations listed above.

2. **Back up before overwriting**: Before copying any config file, check if the target exists and back it up:
   ```bash
   [[ -f ~/.config/gtk-3.0/gtk.css ]] && cp ~/.config/gtk-3.0/gtk.css ~/.config/gtk-3.0/gtk.css.bak
   ```

3. **The GTK CSS is global**: `gtk-3.0/gtk.css` affects ALL GTK3 applications, not just Nemo. The user should understand that every GTK3 app will get true-black backgrounds. If they don't want this, skip the CSS and use Nemo's built-in dark mode instead (they'll lose the glass effect).

4. **The DING exclusion is critical**: If the user has the DING extension (default on Ubuntu), the `:not(.desktopwindow)` exclusion in the CSS is mandatory. Without it, the desktop will be solid black. This is the single most common issue.

5. **dconf paths are hardcoded to GNOME**: The dconf databases assume GNOME's schema paths. Don't load them on Cinnamon, KDE, or other DEs — the paths are different and it will either silently fail or write to wrong keys.

6. **Wallpaper paths in the autostart file are absolute**: The `.desktop` autostart file contains a hardcoded path to the user's home directory. After copying, update the `Exec=` line to match the actual install location.

7. **VS Code vibrancy requires user interaction**: The vibrancy extension modifies VS Code's internal CSS. After install, VS Code will show a "corrupt installation" warning — the user must click through this. You cannot automate this step.

8. **Test after each layer**: Don't apply everything at once and hope. Apply one layer, verify it works, then move to the next. Order: system theme -> terminal -> wallpapers -> Nemo glass -> VS Code.

9. **If wallpaper goes black after applying CSS**: This is the DING conflict. Fix the CSS `:not(.desktopwindow)` exclusion, then restart GNOME Shell with `killall -HUP gnome-shell`.

10. **The restore script is idempotent**: Running it multiple times is safe. It overwrites configs but doesn't accumulate state.

11. **Never trust `gsettings` from a conda shell**: Check `command -v gsettings`. If it is under a conda prefix and `GIO_EXTRA_MODULES` is unset, its reads return defaults and its writes go nowhere. Use `dconf read`/`dconf write`, or `/usr/bin/gsettings`, and confirm every change with `dconf read`. Run `./check-hotkeys.sh` before and after touching shortcuts, and never conclude "the update reset the shortcuts" without comparing `dconf dump` output.
