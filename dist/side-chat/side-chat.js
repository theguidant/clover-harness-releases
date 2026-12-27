import { conversationWith, sideChat } from "../hosts/side-chats.js";
import { SIDE_COMMAND } from "../invocation/invocation.js";
import { START_SCRIPT } from "../invocation/start-script.js";
import { sessionRecord } from "../state/sessions.js";
import { handovers, noteHandover, noteSide } from "../state/side-chats.js";
const COMMAND = `sh ${START_SCRIPT} ${SIDE_COMMAND}`;
/** What the agent of a side chat is told, once. */
export function roleText(workState) {
    return [
        "This is a side chat: a copy of the main chat, opened so that the user can ask, discuss and plan while the agent there goes on working. You know what it knew up to the copy. In this chat:",
        "- Answer and plan. The work under way belongs to the main agent, so do not go on with it. A change to a file outside the backlog folder is refused, and so is a commit of one.",
        `- Write what you plan into ${workState}, as tasks, documents and decisions. Commit only those files, by name: git commit -m "<message>" -- <files>. Others that are changed belong to the main agent.`,
        `- Then hand it over: ${COMMAND} hand "TASK-12 Export the dates" "<the next thing>". The main agent is told, and names it to the user. It starts on it when the user says so.`,
        `- ${COMMAND} sync prints what happened in the main chat since. Run it when the user asks, or when your answer depends on it.`,
        `- Only when the user asks: ${COMMAND} build TASK-12 opens a second agent that builds the task in a folder of its own, and ${COMMAND} end makes this an ordinary chat that may change files here.`,
    ].join("\n");
}
/** What the agent of a side chat is told when it is about to change what belongs to the main agent. */
export const NO_CHANGES = `This is a side chat, and the agent of the main chat works on these files. Plan the change as a task and hand it over: ${COMMAND} hand "<task>". When the user wants it built from here, ${COMMAND} build <task> opens a second agent in a folder of its own, and ${COMMAND} end makes this an ordinary chat. Run either only on the user's word.`;
/** A session's note as a side chat, or a plain refusal. */
function mustBeSide(projectDir, session, parts) {
    const note = sideChat(projectDir, session, parts);
    if (note === undefined) {
        throw new Error("This is no side chat. Only a side chat can do this.");
    }
    return note;
}
/** The most text one catching up prints. A tool's output that is longer is cut by some agents. */
const MOST_TEXT = 24_000;
const saidText = ({ kind, time, text }) => `[${time.slice(0, 16).replace("T", " ")}] ${kind === "message" ? "User" : "Agent"}: ${text}`;
/** The first of what was said that fits, in order, and at least what was said first. What has one time stays together, since the next catching up starts after it. */
function fitting(said) {
    const moments = [...new Set(said.map(({ time }) => time))].map((time) => said.filter((step) => step.time === time));
    const told = [];
    let length = 0;
    for (const together of moments) {
        length += together.reduce((sum, step) => sum + saidText(step).length, 0);
        if (told.length > 0 && length > MOST_TEXT) {
            break;
        }
        told.push(...together);
    }
    return told;
}
/**
 * What happened in the main chat since a side chat knew of it: the messages, the replies and the commits. Notes up to
 * where it was told, so what does not fit now comes the next time.
 */
export function syncSide(projectDir, session, parts) {
    const note = mustBeSide(projectDir, session, parts);
    const own = sessionRecord(projectDir, session);
    const copied = own.transcript === undefined ? undefined : parts.agentFor(own.agent).copies?.until(own.transcript);
    const since = note.syncedTo ?? copied ?? own.firstSeen;
    const main = conversationWith(projectDir, note.main, parts).at(-1) ?? note.main;
    const record = sessionRecord(projectDir, main);
    const transcripts = parts.agentFor(record.agent).transcripts;
    if (transcripts === undefined || record.transcript === undefined) {
        throw new Error("The main chat keeps no transcript the harness can read.");
    }
    const said = transcripts.read(record.transcript).filter((step) => step.kind !== "tool" && step.time > since);
    const told = fitting(said);
    const last = told.at(-1)?.time;
    if (last === undefined) {
        return "Nothing was said in the main chat since.";
    }
    const left = said.length - told.length;
    const commits = parts.versionControl.commits(projectDir).filter(({ time }) => Date.parse(time) > Date.parse(since) && (left === 0 || Date.parse(time) <= Date.parse(last)));
    noteSide(projectDir, session, { ...note, syncedTo: last });
    return [
        "From the main chat since. What its tools did is left out.",
        ...told.map(saidText),
        ...(commits.length === 0 ? [] : ["Commits since:", ...commits.toReversed().map(({ hash, subject }) => `- ${hash} ${subject}`)]),
        ...(left === 0 ? [] : [`${String(left)} later messages and replies are left. Run this again for them.`]),
    ].join("\n");
}
/** Hands what a side chat made to its main chat, whose agent is told at its next step. */
export function handOver(projectDir, session, what, parts, now) {
    const { main } = mustBeSide(projectDir, session, parts);
    noteHandover(projectDir, { side: session, main, at: now.toISOString(), what: [...what], told: false });
    return "Handed over. The main agent is told at its next step.";
}
/** What side chats handed to the conversation of a session, oldest first. */
function handedTo(projectDir, session, parts) {
    const all = handovers(projectDir);
    const sessions = all.length === 0 ? [] : conversationWith(projectDir, session, parts);
    return all.filter(({ main }) => sessions.includes(main));
}
const lines = (handed) => handed.flatMap(({ what }) => what.map((one) => `- ${one}`));
/** What the main agent is told of a handover, once. Nothing when there is none it was not told of. */
export function takeHandovers(projectDir, session, parts) {
    const fresh = handedTo(projectDir, session, parts).filter(({ told }) => !told);
    if (fresh.length === 0) {
        return undefined;
    }
    for (const handover of fresh) {
        noteHandover(projectDir, { ...handover, told: true });
    }
    return ["The user planned this in a side chat, and it is handed to you. Go on with what you are doing. Name it to the user at the end of your reply, under its own heading, and start on it only when they say so:", ...lines(fresh)].join("\n");
}
/** Where a chat stands: a side chat's main chat, or what side chats handed to it. */
export function sideText(projectDir, session, parts) {
    const note = sideChat(projectDir, session, parts);
    if (note !== undefined) {
        return `This is a side chat of session ${note.main}. It knows the main chat ${note.syncedTo === undefined ? "up to the copy" : `up to ${note.syncedTo}`}.`;
    }
    const handed = handedTo(projectDir, session, parts);
    return handed.length === 0 ? "No side chat handed anything to this chat." : ["Handed over by side chats:", ...lines(handed)].join("\n");
}
/** Makes a side chat an ordinary chat, on the user's word: it may then change files. */
export function endSide(projectDir, session, parts) {
    noteSide(projectDir, session, { ...mustBeSide(projectDir, session, parts), ended: true });
    return "This is an ordinary chat now and may change files. The main agent may be changing files in the same folder, so check with git status before a commit and name your own files in it.";
}
