import * as z from "zod";
import { part } from "../host.js";
/** What `orca agent show --json` answers: each place the agent is open, none when it is closed. */
const OrcaShown = z.object({
    ok: z.literal(true),
    result: z.object({ places: z.array(z.looseObject({ kind: z.enum(["chat", "terminal"]), workspace: z.string(), title: z.string(), worktreeId: z.string() })) }),
});
/** What `orca worktree create --json` answers. */
const OrcaCreated = z.object({ ok: z.literal(true), result: z.object({ worktree: z.looseObject({ path: z.string().min(1), branch: z.string().min(1) }) }) });
/** What Orca printed, when it has the form it should have. */
function answerOf(form, printed) {
    try {
        return form.safeParse(JSON.parse(printed)).data;
    }
    catch {
        return undefined;
    }
}
/** Where Orca says the chat is open. Showing it brings forward its workspace, as Orca has no command to show one chat tab (orca 1.4). */
function orcaPlace(printed) {
    const place = answerOf(OrcaShown, printed)?.result.places[0];
    if (place === undefined) {
        return undefined;
    }
    return { label: `${place.workspace}, ${place.title}`, opens: "workspace", facts: { worktree: place.worktreeId } };
}
/** The id of Orca's app on a Mac (Orca.app's Info.plist). */
export const ORCA_MAC_APP = "com.stablyai.orca";
/**
 * Opens a terminal tab in the workspace a folder is in, and shows it (orca terminal create --help). Orca types the command
 * into the tab's own shell. It has no command that opens a copy of a chat as a chat (stablyai/orca issue 72355).
 */
export const orcaTab = (address, { title, folder, command }) => [
    part(address, "program"),
    "terminal",
    "create",
    "--worktree",
    `path:${folder}`,
    "--title",
    title,
    "--command",
    command,
    "--focus",
];
/** Starts a new agent as a new agent tab of Orca does: as a chat or in a terminal, by the user's own setting (orca agent launch --help). */
export const orcaChat = (address, { program, folder, message }) => [
    part(address, "program"),
    "agent",
    "launch",
    "--agent",
    program,
    "--worktree",
    `path:${folder}`,
    "--prompt",
    message,
    "--focus",
    "--json",
];
/** Makes an Orca workspace under the one the chat is in, from the commit the project is at (orca worktree create --help). */
export const orcaWorkFolder = {
    command: (address, { projectDir, name, branch, commit }) => [
        part(address, "program"),
        "worktree",
        "create",
        "--repo",
        `path:${projectDir}`,
        "--name",
        name,
        "--branch",
        branch,
        "--base-branch",
        commit,
        "--parent-worktree",
        `path:${projectDir}`,
        "--json",
    ],
    read: (printed) => {
        const made = answerOf(OrcaCreated, printed)?.result.worktree;
        return made === undefined ? undefined : { folder: made.path, branch: made.branch.replace(/^refs\/heads\//, "") };
    },
};
/** An Orca chat: Orca's command line sends it a message by its Orca session id, and shows its workspace (orca --help). An agent in an Orca terminal is the host orca-terminal. */
export const orca = {
    id: "orca",
    label: "Orca",
    // Orca switches its own window and leaves it behind the others (seen 2026-12-21, orca 1.4.316).
    macApp: ORCA_MAC_APP,
    addressIn: (env) => env.ORCA_AGENT_SESSION_ID === undefined || env.ORCA_CLI_COMMAND === undefined
        ? undefined
        : { session: `orca_session_id:${env.ORCA_AGENT_SESSION_ID}`, program: env.ORCA_CLI_COMMAND },
    // Orca's agent session id stays with the chat or terminal agent when Orca restarts it (seen 2026-12-21).
    conversation: (address) => part(address, "session"),
    send: (address, text) => [[part(address, "program"), "agent", "send", part(address, "session"), text]],
    openTab: orcaTab,
    startChat: orcaChat,
    workFolder: orcaWorkFolder,
    locate: { command: (address) => [part(address, "program"), "agent", "show", part(address, "session"), "--json"], read: orcaPlace },
    show: (address, place) => {
        const worktree = place?.facts.worktree;
        if (worktree === undefined) {
            throw new Error("Orca shows this session open nowhere. It may be closed.");
        }
        return [[part(address, "program"), "worktree", "activate", "--worktree", `id:${worktree}`]];
    },
};
