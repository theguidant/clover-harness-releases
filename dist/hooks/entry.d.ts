import type { HookOutput } from "../agents/agent.js";
import type { CheckContext } from "../checks/check.js";
export interface HookInput {
    moment: string;
    agentId: string;
    projectDir: string;
    /** Fetches the agent's hook message, as it arrived. */
    readStdin(): string;
    /** The environment the agent ran the hook in, where its session host leaves its marks. */
    env: Readonly<Record<string, string | undefined>>;
}
/** What the hook entry is handed: the harness that is running, and the agents and checks it knows. */
export type HookDeps = CheckContext;
/**
 * The one program every agent hook calls. An agent the harness does not know is the one failure
 * it cannot answer, because the answer must be in that agent's own terms.
 */
export declare function runHook(input: HookInput, deps: HookDeps): HookOutput;
