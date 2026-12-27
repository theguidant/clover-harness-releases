import type { NewTab } from "../hosts/host.js";
/** What opens a window of the user's own terminal app, for a session in a program that can open no tab. */
export interface TerminalWindow {
    /** Whether it can on this system. */
    available: boolean;
    /** Opens a window in a folder and runs a command there. */
    open(tab: NewTab): void;
}
