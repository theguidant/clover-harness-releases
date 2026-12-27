import type { Agent } from "./agents/agent.js";
import type { Check } from "./checks/check.js";
import type { GitHost } from "./git-host/git-host.js";
import type { Host } from "./hosts/host.js";
import type { KeepAwake } from "./keep-awake/keep-awake.js";
import type { Notifier } from "./notifier/notifier.js";
import type { Runner } from "./runner/runner.js";
import type { TerminalWindow } from "./terminal-window/terminal-window.js";
import type { ToolSource } from "./tools/tool-source.js";
import type { VersionControl } from "./version-control/version-control.js";
import type { WorkState } from "./work-state/work-state.js";
/** The agents, checks and runner a part may use. Handed in, so no part reaches for a registry itself. */
export interface Wiring {
    /** Every agent the harness can write for, chosen by the project or not. */
    agents: readonly Agent[];
    agentFor(id: string): Agent;
    checkFor(name: string): Check;
    /** Every program a session can run in that the harness can reach, such as tmux or Orca, innermost first. */
    hosts: readonly Host[];
    /** What starts the checks at the moments git starts. */
    runner: Runner;
    /** Where the harness's tools come from, kept in the given shared folder. */
    toolSource: (folder: string) => ToolSource;
    /** The tool that keeps a project's history. */
    versionControl: VersionControl;
    /** The tool a project keeps its work in. */
    workState: WorkState;
    /** The service that keeps a project's repository online, where its tasks are copied to issues. */
    gitHost: GitHost;
    /** What shows notifications on the person's screen. */
    notifier: Notifier;
    /** What holds the machine awake while an agent works alone. */
    keepAwake: KeepAwake;
    /** What opens a window of the user's terminal app. */
    terminalWindow: TerminalWindow;
}
