import { ESCAPE, STOP_KEYS, part } from "../host.js";
/** kitty: remote control types into a window by its id (sw.kovidgoyal.net/kitty/remote-control). Needs allow_remote_control on. */
export const kitty = {
    id: "kitty",
    label: "kitty",
    addressIn: (env) => env.KITTY_WINDOW_ID === undefined || env.KITTY_LISTEN_ON === undefined ? undefined : { window: env.KITTY_WINDOW_ID, listen: env.KITTY_LISTEN_ON },
    send: (address, text) => [["kitten", "@", "--to", part(address, "listen"), "send-text", "--match", `id:${part(address, "window")}`, `${text}\r`]],
    interrupt: (address) => [["kitten", "@", "--to", part(address, "listen"), "send-text", "--match", `id:${part(address, "window")}`, ESCAPE]],
    stop: (address) => [["kitten", "@", "--to", part(address, "listen"), "send-text", "--match", `id:${part(address, "window")}`, STOP_KEYS]],
    openTab: (address, { title, folder, command, shell }) => ["kitten", "@", "--to", part(address, "listen"), "launch", "--type=tab", "--tab-title", title, "--cwd", folder, shell, "-lic", command],
    show: (address) => [["kitten", "@", "--to", part(address, "listen"), "focus-window", "--match", `id:${part(address, "window")}`]],
};
