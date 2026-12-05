#!/usr/bin/env bash
# Install the Samsung Odyssey G9 (LC49G95T) over HDMI + NVIDIA display setup, and the guards against live
# NVIDIA driver swaps. See "Samsung G9 over HDMI on NVIDIA" in ../README.md.
#
#   sudo ./install.sh          install (backs up anything it replaces to <file>.bak-YYYYMMDD_HHMMSS)
#   ./install.sh --check       report what is installed and whether it matches the repo; changes nothing
#
# Installs:
#   /etc/X11/xorg.conf.d/20-samsung-static-edid.conf   force HDMI-0 with the static EDID, no hotplug detection
#   /etc/X11/xorg.conf.d/10-no-dpms.conf               no X screen blanking or DPMS
#   /etc/X11/samsung_lc49g95t.edid                     only if missing (the live copy keeps the real serial)
#   /etc/dconf/db/local.d/00-no-suspend                no sleep, idle blanking or lock screen (../configs/)
#   /etc/dconf/db/local.d/locks/00-no-lock-screen      stop apps and users turning the lock screen back on
#   /etc/apt/apt.conf.d/51unattended-upgrades-no-nvidia  unattended-upgrades never touches the NVIDIA driver
#   /etc/apt/apt.conf.d/99nvidia-reboot-warning        banner after apt if the driver needs a reboot
#   /usr/local/bin/nvidia-driver-check                 version check used by the apt hook and the mw alias

set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(dirname "$HERE")"
STAMP="$(date +%Y%m%d_%H%M%S)"

# source|destination|mode   (mode "ifmissing" = install only when the destination does not exist)
FILES=(
    "$HERE/xorg.conf.d/20-samsung-static-edid.conf|/etc/X11/xorg.conf.d/20-samsung-static-edid.conf|644"
    "$HERE/xorg.conf.d/10-no-dpms.conf|/etc/X11/xorg.conf.d/10-no-dpms.conf|644"
    "$HERE/samsung_lc49g95t.edid|/etc/X11/samsung_lc49g95t.edid|ifmissing"
    "$REPO/configs/00-no-suspend|/etc/dconf/db/local.d/00-no-suspend|644"
    "$HERE/dconf/locks/00-no-lock-screen|/etc/dconf/db/local.d/locks/00-no-lock-screen|644"
    "$HERE/apt/51unattended-upgrades-no-nvidia|/etc/apt/apt.conf.d/51unattended-upgrades-no-nvidia|644"
    "$HERE/apt/99nvidia-reboot-warning|/etc/apt/apt.conf.d/99nvidia-reboot-warning|644"
    "$HERE/nvidia-driver-check|/usr/local/bin/nvidia-driver-check|755"
)

if [[ "${1:-}" == "--check" ]]; then
    bad=0
    for entry in "${FILES[@]}"; do
        IFS='|' read -r src dst mode <<< "$entry"
        if [[ ! -e "$dst" ]]; then echo "MISSING   $dst"; bad=1
        elif [[ "$mode" == "ifmissing" ]]; then echo "present   $dst"
        elif cmp -s "$src" "$dst"; then echo "ok        $dst"
        else echo "DIFFERS   $dst"; bad=1
        fi
    done
    "$HERE/nvidia-driver-check" || bad=1
    exit $bad
fi

if [[ $EUID -ne 0 ]]; then
    echo "Run with sudo: sudo $0   (or $0 --check to only report)" >&2
    exit 1
fi

dconf_changed=false
for entry in "${FILES[@]}"; do
    IFS='|' read -r src dst mode <<< "$entry"
    if [[ "$mode" == "ifmissing" ]]; then
        [[ -e "$dst" ]] && { echo "kept      $dst (exists)"; continue; }
        mode=644
    fi
    if [[ -e "$dst" ]] && cmp -s "$src" "$dst"; then echo "ok        $dst"; continue; fi
    [[ -e "$dst" ]] && cp -a "$dst" "$dst.bak-$STAMP" && echo "backup    $dst.bak-$STAMP"
    install -D -m "$mode" "$src" "$dst"
    echo "installed $dst"
    [[ "$dst" == /etc/dconf/* ]] && dconf_changed=true
done
$dconf_changed && dconf update && echo "dconf database rebuilt"

echo
echo "unattended-upgrades blacklist now in effect:"
apt-config dump | grep -A8 '^Unattended-Upgrade::Package-Blacklist' | grep -E '^Unattended-Upgrade::Package-Blacklist::' || echo "  (none found: check /etc/apt/apt.conf.d/)"
echo
"$HERE/nvidia-driver-check" || true
echo "X config changes take effect at the next login or reboot."
