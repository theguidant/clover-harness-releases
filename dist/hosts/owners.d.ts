import type { Agent } from "../agents/agent.js";
import type { GitHost } from "../git-host/git-host.js";
import type { ToolSource } from "../tools/tool-source.js";
import type { VersionControl } from "../version-control/version-control.js";
/** What it takes to name who works on a task. */
interface Parts {
    gitHost: GitHost;
    versionControl: VersionControl;
    tools: ToolSource;
    agentFor: (id: string) => Agent;
}
/** The user as an owner or an author: by their account at the git host, or by the name git writes in their commits. Nothing when neither is known. */
export declare function userIn(projectDir: string, parts: Pick<Parts, "gitHost" | "versionControl" | "tools">, env: NodeJS.ProcessEnv): string | undefined;
/** The agent of a session as an owner or an author: by its model, or by its own name when it does not say which model it is. */
export declare function agentNameIn(projectDir: string, { agent, session }: {
    agent: string;
    session: string;
}, parts: Parts): string;
/**
 * Who works on a task in an agent's session, as its owners (decision-78): the user, by their account at the git host, or
 * by the name git writes in their commits when they are not signed in there, and the agent.
 */
export declare function ownersIn(projectDir: string, { agent, session }: {
    agent: string;
    session: string;
}, parts: Parts, env: NodeJS.ProcessEnv): string[];
export {};
