import type { Wiring } from "./wiring.js";
/**
 * The parts the harness ships with: its agents, its checks, the session hosts, the runner for git's moments, the source
 * of its tools, the tool that keeps a project's history, the tool a project keeps its work in, its git host, what shows notifications, what holds the machine awake
 * and what opens a terminal window.
 * This is the one place that names them. Every other part is handed a `Wiring` and knows only the interfaces.
 */
export declare const registered: Wiring;
