import { mkdirSync } from "node:fs";
import { basename, dirname } from "node:path";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { readNote, stateFile } from "../state/state-file.js";
import { monitored } from "./monitor.js";
import { noticesOn } from "./notice-setting.js";
/** Something that happened longer ago than this is no news, such as what a computer finds when it wakes up. */
const NEWS_MS = 15 * 60 * 1000;
const MINUTE_MS = 60 * 1000;
/** Something to tell the person. The key stays the same for as long as it is the same news. */
export const News = z.object({
    key: z.string().describe("Stays the same for as long as it is the same news, so it is told once"),
    item: z.string().describe("The id of the work or the chat it is about, as progress.list gives it and progress.show takes it"),
    title: z.string().describe("The work's title"),
    text: z.string().describe("What happened: what it waits for, why it failed, or how long it gave no sign of life"),
});
const turnKey = (session) => `${session} waiting`;
/** The work that failed. A check of the harness is left out: its agent hears of it and sees to it. So is what the person marked as failed themselves. */
function failures(works, now) {
    return works
        .filter(({ kind, state, ended, byUser }) => !byUser && kind !== "agent" && kind !== "check" && state === "failed" && ended !== null && now - Date.parse(ended) < NEWS_MS)
        .map((work) => ({ key: `${work.id} failed`, item: work.id, title: work.title, text: work.note === null ? "Failed." : `Failed: ${work.note}` }));
}
/** The chats, sub-agents and commands that gave no sign of life for a while. Work a chat named stalls with its chat, which is told once. */
function stalls(works, now) {
    return works
        .filter(({ kind, state, lastSign }) => kind !== "work" && state === "stalled" && now - Date.parse(lastSign) < 2 * NEWS_MS)
        .map((work) => {
        const quiet = `No activity for ${String(Math.floor((now - Date.parse(work.lastSign)) / MINUTE_MS))} min.`;
        return { key: `${work.id} stalled ${work.lastSign}`, item: work.id, title: work.title, text: work.doing === null ? quiet : `${quiet} Last call: ${work.doing.what}` };
    });
}
/**
 * The work that waits for the person: by its agent's own word, or because the chat's turn is over while the work is not.
 * One for each chat, however much of its work waits.
 */
function waits(works, now) {
    const waiting = works.filter(({ kind, state }) => kind === "work" && state === "waiting");
    const asked = waiting.flatMap((work) => work.waitsFor?.on === "user" && now - Date.parse(work.lastSign) < NEWS_MS
        ? [{ key: `${work.id} waiting ${work.lastSign}`, item: work.id, title: work.title, text: `Waiting for you: ${work.waitsFor.what}` }]
        : []);
    const chats = works.filter(({ kind, state, lastSign }) => kind === "agent" && state === "waiting" && now - Date.parse(lastSign) < NEWS_MS);
    const over = chats.flatMap((chat) => {
        const own = waiting.filter(({ session }) => session === chat.id);
        const latest = own.toSorted((a, b) => a.started.localeCompare(b.started)).at(-1);
        return latest === undefined || own.some(({ waitsFor }) => waitsFor !== null)
            ? []
            : [{ key: turnKey(chat.id), item: chat.id, title: latest.title, text: `Waiting for you in the chat "${chat.title}".` }];
    });
    return [...asked, ...over];
}
/** What the person was told of already, by its key. */
const Told = z.array(z.string());
const toldFile = (projectDir) => stateFile(projectDir, "monitor-notices.json");
/**
 * The work in a project that waits for the person, failed or stalled lately: what a notification tells of. Also for an
 * app that sends its own, with the harness's turned off.
 */
export function newsOf(projectDir, wiring, now) {
    const works = monitored(projectDir, wiring, now);
    return [...waits(works, now), ...failures(works, now), ...stalls(works, now)];
}
/**
 * Tells the person, with a notification, of each piece of work that waits for them, failed or stalled since they were
 * last told. Gives how many were sent.
 */
export function sendNotices(projectDir, sharedDir, wiring, now = Date.now()) {
    if (!wiring.notifier.available || !noticesOn(sharedDir)) {
        return 0;
    }
    const news = newsOf(projectDir, wiring, now);
    const file = toldFile(projectDir);
    const told = new Set(readNote(file, Told));
    const fresh = news.filter(({ key }) => !told.has(key));
    if (fresh.length > 0 || told.size > news.length) {
        mkdirSync(dirname(file), { recursive: true });
        // Kept before anything is sent, so a refused notification is not tried again every minute.
        writeJson(file, news.map(({ key }) => key));
    }
    for (const { title, text } of fresh) {
        wiring.notifier.send({ title, subtitle: basename(projectDir), text });
    }
    return fresh.length;
}
/** The person wrote in a chat, so when it waits for them again that is news. */
export function answered(projectDir, session) {
    const file = toldFile(projectDir);
    const told = readNote(file, Told);
    if (told?.includes(turnKey(session)) === true) {
        writeJson(file, told.filter((key) => key !== turnKey(session)));
    }
}
