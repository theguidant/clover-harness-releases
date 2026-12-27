import { kitty } from "./kitty/index.js";
import { orca } from "./orca/index.js";
import { orcaTerminal } from "./orca-terminal/index.js";
import { tmux } from "./tmux/index.js";
import { wezterm } from "./wezterm/index.js";
/**
 * Every session host the harness knows, innermost first: a multiplexer can run inside a terminal app, and the session
 * sits in the multiplexer. A new host is its folder and one line here.
 */
export const hosts = [tmux, kitty, wezterm, orcaTerminal, orca];
