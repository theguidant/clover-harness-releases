import { type RunProgram } from "../tools/run.js";
import type { TerminalWindow } from "./terminal-window.js";
/**
 * A new terminal window on a Mac. macOS opens a file that ends in .command in the terminal app the user chose for it,
 * Terminal when they chose none, and runs it there. The file removes itself as its first step.
 */
export declare function macTerminalWindow(run: RunProgram, platform: NodeJS.Platform): TerminalWindow;
