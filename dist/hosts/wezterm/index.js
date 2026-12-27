import { ESCAPE, STOP_KEYS, part } from "../host.js";
/** WezTerm: its command line types into a pane by its id (wezterm.org/cli/cli/send-text.html). Runs on Windows too. */
export const wezterm = {
    id: "wezterm",
    label: "WezTerm",
    addressIn: (env) => (env.WEZTERM_PANE === undefined || env.WEZTERM_PANE === "" ? undefined : { pane: env.WEZTERM_PANE }),
    send: (address, text) => [["wezterm", "cli", "send-text", "--pane-id", part(address, "pane"), "--no-paste", "--", `${text}\r`]],
    interrupt: (address) => [["wezterm", "cli", "send-text", "--pane-id", part(address, "pane"), "--no-paste", ESCAPE]],
    stop: (address) => [["wezterm", "cli", "send-text", "--pane-id", part(address, "pane"), "--no-paste", STOP_KEYS]],
    // wezterm.org/cli/cli/spawn.html: what stands after "--" is run in the place of the shell.
    openTab: (address, { folder, command, shell }) => ["wezterm", "cli", "spawn", "--pane-id", part(address, "pane"), "--cwd", folder, "--", shell, "-lic", command],
    show: (address) => [["wezterm", "cli", "activate-pane", "--pane-id", part(address, "pane")]],
};
