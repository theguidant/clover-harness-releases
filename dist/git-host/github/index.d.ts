import type { RunProgram } from "../../tools/run.js";
import type { GitHost } from "../git-host.js";
/** GitHub, reached through its own command-line tool, gh (decision-150). */
export declare function github(run: RunProgram): GitHost;
