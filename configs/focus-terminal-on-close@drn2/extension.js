// Focus Terminal On Close -- created 2026-12-01, rewritten 2026-12-01 (v2)
//
// A terminal window is the default focus fallback. Whenever keyboard focus would
// land on nothing or on the desktop (closing a window or video, closing a
// browser, switching workspace), focus the most recently used terminal on the
// active workspace, so the keyboard is at its prompt.
//
// Rules:
//   1. Focus is null or on the desktop window            -> focus a terminal.
//   2. The focused window was just closed and mutter
//      moved focus to a non-terminal window               -> focus a terminal.
//   3. Anything else (a real window you chose)            -> leave it alone.
// Never acts in the Overview, on the lock screen, or within 500 ms of a click
// (so a deliberate click on a desktop icon still works).
// No terminal on the active workspace: does nothing (GNOME default applies).
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import Meta from 'gi://Meta';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const TERMINAL_CLASSES = [
    'gnome-terminal-server', 'gnome-terminal', 'org.gnome.terminal',
    'org.gnome.ptyxis', 'ptyxis', 'kgx', 'org.gnome.console', 'kitty',
    'alacritty', 'xterm', 'uxterm', 'konsole', 'tilix', 'terminator',
    'wezterm', 'foot', 'xfce4-terminal', 'urxvt', 'st-256color',
];
const DEBOUNCE_MS = 100;      // let mutter finish its own focus choice first
const CLICK_GRACE_US = 500000; // 500 ms, in microseconds

function isTerminal(win) {
    return TERMINAL_CLASSES.includes((win.get_wm_class() || '').toLowerCase());
}

export default class FocusTerminalFallback extends Extension {
    enable() {
        this._cur = global.display.focus_window;   // window with focus now
        this._prev = null;                          // window focused before the last change
        this._closedFocused = false;                // the focused window was just closed
        this._lastClick = 0;
        this._timeout = 0;
        this._winSigs = new Map();

        this._focusId = global.display.connect('notify::focus-window', () => {
            const f = global.display.focus_window;
            if (f !== this._cur) {
                if (this._cur)
                    this._prev = this._cur;         // ignore the transient null
                this._cur = f;
            }
            this._schedule();
        });
        this._wsId = global.workspace_manager.connect('workspace-switched',
            () => this._schedule());
        this._createdId = global.display.connect('window-created',
            (_d, w) => this._watch(w));
        this._clickId = global.stage.connect('captured-event', (_a, ev) => {
            if (ev.type() === Clutter.EventType.BUTTON_PRESS)
                this._lastClick = GLib.get_monotonic_time();
            return Clutter.EVENT_PROPAGATE;
        });
        for (const a of global.get_window_actors())
            this._watch(a.meta_window);

        this._schedule();   // also covers login with nothing focused
    }

    disable() {
        global.display.disconnect(this._focusId);
        global.display.disconnect(this._createdId);
        global.workspace_manager.disconnect(this._wsId);
        global.stage.disconnect(this._clickId);
        for (const [w, id] of this._winSigs) {
            try { w.disconnect(id); } catch (e) { /* window already gone */ }
        }
        this._winSigs.clear();
        if (this._timeout) {
            GLib.source_remove(this._timeout);
            this._timeout = 0;
        }
        this._cur = this._prev = null;
    }

    _watch(w) {
        if (this._winSigs.has(w))
            return;
        this._winSigs.set(w, w.connect('unmanaged', () => this._closed(w)));
    }

    _closed(w) {
        this._winSigs.delete(w);
        const hadFocus = (w === this._cur) || (w === this._prev);
        if (w === this._cur)
            this._cur = null;
        if (hadFocus && w.get_window_type() === Meta.WindowType.NORMAL &&
            !w.get_transient_for() && !isTerminal(w))
            this._closedFocused = true;
        this._schedule();
    }

    _schedule() {
        if (this._timeout)
            GLib.source_remove(this._timeout);
        this._timeout = GLib.timeout_add(GLib.PRIORITY_DEFAULT, DEBOUNCE_MS, () => {
            this._timeout = 0;
            this._check();
            return GLib.SOURCE_REMOVE;
        });
    }

    _check() {
        const closedFocused = this._closedFocused;
        this._closedFocused = false;

        if (Main.overview.visible || Main.sessionMode.isLocked)
            return;

        const focus = global.display.focus_window;
        const onDesktop = !focus || focus.get_window_type() === Meta.WindowType.DESKTOP;
        const clickedJustNow =
            GLib.get_monotonic_time() - this._lastClick < CLICK_GRACE_US;

        let need = false;
        if (onDesktop && !clickedJustNow)
            need = true;                                  // rule 1
        else if (closedFocused && focus && !isTerminal(focus))
            need = true;                                  // rule 2

        if (!need)
            return;

        const ws = global.workspace_manager.get_active_workspace();
        const mru = global.display.get_tab_list(Meta.TabList.NORMAL, ws);
        const term = mru.find(x => !x.minimized && isTerminal(x));
        if (term && term !== focus)
            Main.activateWindow(term);
    }
}
