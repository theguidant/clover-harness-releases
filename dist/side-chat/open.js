import { homedir } from "node:os";
import { statSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { hostById } from "../hosts/host.js";
import { sideChat } from "../hosts/side-chats.js";
import { SIDE_OF_MARK, shellLiteral } from "../invocation/invocation.js";
import { knownSessions, sessionRecord } from "../state/sessions.js";
import { saidBy } from "../tools/run.js";
import { changedRecords } from "../work-state/changed-records.js";
const HOST_TIME_LIMIT_MS = 15_000;
/** A host may fetch from the remote and copy the whole project before it answers. */
const WORK_FOLDER_TIME_LIMIT_MS = 120_000;
/** The chat that was written in last, for a person who names none. A side chat is no main chat. */
export function latestChat(projectDir, wiring) {
    const active = ({ transcript }) => (transcript === undefined ? 0 : (statSync(transcript, { throwIfNoEntry: false })?.mtimeMs ?? 0));
    const [latest] = knownSessions(projectDir)
        .filter((record) => active(record) > 0 && sideChat(projectDir, record.session, wiring) === undefined)
        .toSorted((a, b) => active(b) - active(a));
    if (latest === undefined) {
        throw new Error("No agent has worked in this project lately, so there is no chat to open a side chat of.");
    }
    return latest.session;
}
/** The program a chat runs in, when the harness knows it. */
function hostOf({ host }, { hosts }) {
    return host === undefined ? undefined : { host: hostById(host.id, hosts), address: host.address };
}
/**
 * Opens a copy of a chat next to it: in a new tab of the program it runs in, or in a new terminal window when that program
 * can open none or is one the harness doesn't know. Says where it is.
 */
function openCopy(projectDir, session, { title, folder, before, message }, { wiring, run, env }) {
    const record = sessionRecord(projectDir, session);
    const agent = wiring.agentFor(record.agent);
    if (agent.copies === undefined) {
        throw new Error(`${agent.label} has no command that copies a chat.`);
    }
    const command = `${before}${agent.copies.command(record, { homeDir: homedir(), name: title, message })}`;
    const tab = { title, folder, command, shell: env.SHELL ?? "/bin/sh" };
    const place = hostOf(record, wiring);
    if (place?.host.openTab !== undefined) {
        const { host, address } = place;
        const [program, ...args] = place.host.openTab(address, tab);
        const ran = run(program, args, env, HOST_TIME_LIMIT_MS);
        if (ran.status !== 0) {
            throw new Error(`${host.label} opened no tab. ${saidBy(program, ran)}\nTo open it yourself, run this in a new terminal, in ${folder}:\n${command}`);
        }
        return `in a new tab of ${host.label}`;
    }
    if (!wiring.terminalWindow.available) {
        throw new Error(`The harness can open no terminal window on this system. Run this in a new terminal, in ${folder}:\n${command}`);
    }
    wiring.terminalWindow.open(tab);
    return "in a new terminal window";
}
/** Opens a side chat of a chat: a copy that knows it is one from its first message on. It costs nothing until the user writes in it. */
export function openSideChat(projectDir, session, opening) {
    const where = openCopy(projectDir, session, { title: "Side chat", folder: projectDir, before: `${SIDE_OF_MARK}=${shellLiteral(session)} ` }, opening);
    return `Opened a side chat ${where}. It knows this chat up to now.`;
}
/** The words a second agent starts with. A copy is told first that it is no longer the chat it remembers. A new chat gets the task first, since its host names it by its first words. */
function builderText(task, { folder, branch }, label, copied) {
    const build = `Build ${task} here. The user asked for it. Read the task in ${label} first and claim it by setting it In Progress. Set up what a fresh copy of the project needs, such as its packages.`;
    const place = `in a work folder of your own: ${folder}, on the branch ${branch}.`;
    const start = copied
        ? [`You are now a main agent, ${place} The chat you were copied from goes on in its own folder.`, build]
        : [build, `You work ${place} Another agent goes on in the project's main folder.`];
    return [...start, "Change files only in this folder. When it is done, tell the user, and join the branch only on their word."].join("\n");
}
/**
 * Makes the folder a second agent works in: a workspace of the program the chat runs in when that program has them, such as
 * Orca, and else a work folder of git beside the project. Both start from the project's last commit.
 */
function newWorkFolder(projectDir, session, branch, { wiring, run, env }) {
    const { versionControl } = wiring;
    const place = hostOf(sessionRecord(projectDir, session), wiring);
    const commit = versionControl.ownCommit(projectDir);
    if (place?.host.workFolder === undefined || commit === undefined) {
        const folder = join(dirname(projectDir), `${basename(projectDir)}-${branch}`);
        versionControl.addWorkFolder(projectDir, folder, branch);
        return { folder, branch };
    }
    const { host, address } = place;
    const [program, ...args] = place.host.workFolder.command(address, { projectDir, name: branch, branch, commit });
    const ran = run(program, args, env, WORK_FOLDER_TIME_LIMIT_MS);
    const made = ran.status === 0 ? place.host.workFolder.read(ran.stdout) : undefined;
    if (made === undefined) {
        throw new Error(`${host.label} made no workspace for ${branch}. ${saidBy(program, ran)}`);
    }
    if (versionControl.ownCommit(made.folder) !== commit) {
        throw new Error(`${host.label} made the workspace ${made.folder} from another commit than the project is at, so the task may be missing there. No agent was started in it.`);
    }
    return made;
}
/**
 * Starts the agent that builds a task: as a new chat in a program that has chats of its own, such as Orca, where it knows
 * only the task, and else as a copy in a new tab. Says where it is.
 */
function startBuilder(projectDir, session, task, made, opening) {
    const { wiring, run, env } = opening;
    const { label } = wiring.workState;
    const record = sessionRecord(projectDir, session);
    const place = hostOf(record, wiring);
    if (place?.host.startChat === undefined) {
        return openCopy(projectDir, session, { title: task, folder: made.folder, before: "", message: builderText(task, made, label, true) }, opening);
    }
    const { host, address } = place;
    const chat = { program: wiring.agentFor(record.agent).program, folder: made.folder, message: builderText(task, made, label, false) };
    const [program, ...args] = place.host.startChat(address, chat);
    const ran = run(program, args, env, HOST_TIME_LIMIT_MS);
    if (ran.status !== 0) {
        throw new Error(`${host.label} started no agent in ${made.folder}. ${saidBy(program, ran)}\nTo start one yourself, open a new chat in that workspace and give it this:\n${chat.message}`);
    }
    return `as a new chat in ${host.label}. It knows only what the task says`;
}
/**
 * Opens a second agent that builds a task: in a work folder and on a branch of its own, so two agents never change
 * the same files. The task has to be committed, or the new folder would not hold it.
 */
export function openBuilder(projectDir, session, task, opening) {
    const { workState, versionControl } = opening.wiring;
    if (!workState.tasks(projectDir).some(({ id }) => id === task)) {
        throw new Error(`${workState.label} has no ${task}.`);
    }
    const uncommitted = workState.taskLabels(projectDir, changedRecords(workState, versionControl, projectDir));
    if (uncommitted.some((changed) => changed.task === task)) {
        throw new Error(`${task} has changes that are not committed, so a new folder would not have them. Commit its file first, then try again.`);
    }
    const made = newWorkFolder(projectDir, session, task.toLowerCase(), opening);
    return `Opened a second agent for ${task} ${startBuilder(projectDir, session, task, made, opening)}. It works in ${made.folder}, on the branch ${made.branch}.`;
}
