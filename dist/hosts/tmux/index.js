import { part } from "../host.js";
/** tmux: send-keys types into a pane by its id, from the man page of tmux (man7.org/linux/man-pages/man1/tmux.1.html). */
export const tmux = {
    id: "tmux",
    label: "tmux",
    addressIn: (env) => (env.TMUX_PANE === undefined || env.TMUX_PANE === "" ? undefined : { pane: env.TMUX_PANE }),
    send: (address, text) => [
        ["tmux", "send-keys", "-t", part(address, "pane"), "-l", "--", text],
        ["tmux", "send-keys", "-t", part(address, "pane"), "Enter"],
    ],
    interrupt: (address) => [["tmux", "send-keys", "-t", part(address, "pane"), "Escape"]],
    stop: (address) => [["tmux", "send-keys", "-t", part(address, "pane"), "C-c", "C-c", "C-c"]],
    show: (address) => [
        ["tmux", "select-window", "-t", part(address, "pane")],
        ["tmux", "select-pane", "-t", part(address, "pane")],
    ],
    // tmux(1), new-window: several arguments are run as they are, with no shell around them.
    openTab: (address, { title, folder, command, shell }) => ["tmux", "new-window", "-a", "-t", part(address, "pane"), "-c", folder, "-n", title, shell, "-lic", command],
};
