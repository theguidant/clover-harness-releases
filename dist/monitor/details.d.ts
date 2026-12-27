import type { Wiring } from "../wiring.js";
import type { WorkDetails } from "./shown.js";
/** The error for an id that no work here has. */
export declare function unknownWork(id: string): Error;
/**
 * All there is to see of one line of the monitor: what was asked, what came of it so far, and what happened when. It is
 * read when somebody asks for it, from the agent's own transcript and the command's own output, and kept nowhere.
 */
export declare function workDetails(projectDir: string, id: string, agents: Pick<Wiring, "agentFor">): WorkDetails;
