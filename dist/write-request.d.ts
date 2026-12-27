import type { CombinedItem } from "./contracts/catalog.js";
import type { Answers } from "./contracts/settings.js";
import type { ProgramPlace } from "./invocation/place.js";
import type { Skill } from "./skills/skills.js";
/** What a part that plans files for a project is handed: an agent's writer, the runner. */
export interface WriteRequest {
    items: readonly CombinedItem[];
}
/**
 * What an agent's writer is handed: the request, where the harness program is found, the answers the project is set up
 * with, and the skills to put where the agent reads them.
 */
export interface AgentWriteRequest extends WriteRequest {
    place: ProgramPlace;
    settings: Answers;
    /** The skills the checks of the items rely on. None for an agent that does not work in the project. */
    skills: readonly Skill[];
}
