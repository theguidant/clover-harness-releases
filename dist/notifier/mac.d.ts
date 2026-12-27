import { type RunProgram } from "../tools/run.js";
import type { Notifier } from "./notifier.js";
/** Notifications of macOS. A click on one opens nothing: macOS lets only an app of its own do that. */
export declare function macNotifier(runProgram: RunProgram, platform: NodeJS.Platform): Notifier;
