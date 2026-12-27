import { join } from "node:path";
import * as z from "zod";
import { ESCAPE, part, STOP_KEYS } from "../host.js";
import { ORCA_MAC_APP, orcaChat, orcaTab, orcaWorkFolder } from "../orca/index.js";
/** What `orca agent list --json` answers: each agent open now, with the pane it runs in. An agent that ended is left out. */
const OrcaAgents = z.object({
    ok: z.literal(true),
    result: z.object({ agents: z.array(z.looseObject({ paneKey: z.string(), workspace: z.string(), title: z.string() })) }),
});
/** Where Orca lists the agent of this pane, or nothing when it lists it no more: the agent ended, or its tab was closed. */
function listedPlace(printed, address) {
    let answer;
    try {
        answer = JSON.parse(printed);
    }
    catch {
        return undefined;
    }
    const listed = OrcaAgents.safeParse(answer);
    const agent = listed.success ? listed.data.result.agents.find((open) => open.paneKey === part(address, "pane")) : undefined;
    return agent === undefined ? undefined : { label: `${agent.workspace}, ${agent.title}`, opens: "session", facts: {} };
}
/** The Orca program: the one Orca names, or the one in the folder of Orca's programs. */
function orcaProgram(env) {
    if (env.ORCA_CLI_COMMAND !== undefined && env.ORCA_CLI_COMMAND !== "") {
        return env.ORCA_CLI_COMMAND;
    }
    return env.ORCA_CLI_BIN_DIR === undefined || env.ORCA_CLI_BIN_DIR === "" ? undefined : join(env.ORCA_CLI_BIN_DIR, "orca");
}
/** Types into the agent's terminal, as `orca terminal send` does (orca terminal send --help). */
const typed = (address, text, ...more) => [
    part(address, "program"),
    "terminal",
    "send",
    "--terminal",
    part(address, "terminal"),
    "--text",
    text,
    ...more,
];
/**
 * An agent in an Orca terminal: Orca gives it a terminal handle and a pane, and types into the terminal for it. Seen
 * 2026-12-21 with Orca 1.4.314: Escape interrupts Claude Code's step, a message with --enter starts a turn, and once the
 * agent exits Orca lists it no more, so the harness asks before it types and never types into the bare shell.
 */
export const orcaTerminal = {
    id: "orca-terminal",
    label: "Orca",
    macApp: ORCA_MAC_APP,
    addressIn: (env) => {
        const program = orcaProgram(env);
        const terminal = env.ORCA_TERMINAL_HANDLE;
        const pane = env.ORCA_PANE_KEY;
        return program === undefined || terminal === undefined || terminal === "" || pane === undefined || pane === "" ? undefined : { terminal, pane, program };
    },
    send: (address, text) => [typed(address, text, "--enter")],
    interrupt: (address) => [typed(address, ESCAPE)],
    stop: (address) => [typed(address, STOP_KEYS)],
    openTab: orcaTab,
    startChat: orcaChat,
    workFolder: orcaWorkFolder,
    locate: { command: (address) => [part(address, "program"), "agent", "list", "--json"], read: listedPlace },
    show: (address) => [[part(address, "program"), "terminal", "switch", "--terminal", part(address, "terminal")]],
};
