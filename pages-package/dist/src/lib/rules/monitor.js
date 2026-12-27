import { holdersIn, stuckIn } from "clover-harness/needs";
import { m } from "../../paraglide/messages.js";
import { ago, duration, ms } from "./derive.js";
/** The order of every list of work: open work in the order it started, then ended work with the newest first. */
function inOrder({ work: a }, { work: b }) {
    if (a.ended === null || b.ended === null) {
        return Number(a.ended !== null) - Number(b.ended !== null) || a.started.localeCompare(b.started);
    }
    return b.ended.localeCompare(a.ended);
}
/**
 * Each piece of work of a project, with the work that belongs to it inside it, by the harness's own link. A check that
 * is over is left out there, because every commit and turn adds some. Dismissed work is left out unless asked for.
 */
export function cardsOf(project, all, withDismissed) {
    const known = new Map(all.map((one) => [one.id, one]));
    const holders = holdersIn(all);
    const cards = all.map((one) => {
        const chat = one.kind === "agent" || one.session === null ? undefined : known.get(one.session);
        return { work: one, project, chat: chat ?? null, top: !holders.has(one.id), held: [] };
    });
    const byId = new Map(cards.map((card) => [card.work.id, card]));
    const shown = cards.filter((card) => withDismissed || !card.work.dismissed).toSorted(inOrder);
    for (const card of shown) {
        const holder = holders.get(card.work.id);
        if (holder !== undefined && (card.work.kind !== "check" || card.work.ended === null)) {
            byId.get(holder.id)?.held.push(card);
        }
    }
    return shown;
}
export function groupsOf(cards) {
    const top = cards.filter((card) => card.top);
    const open = top.filter(({ work }) => work.ended === null);
    const stuckIds = new Set(stuckIn(top.map(({ work }) => work)).map(({ id }) => id));
    const stuck = new Set(top.filter(({ work }) => stuckIds.has(work.id)));
    const tasks = open.filter((card) => card.work.kind !== "agent" && !isUp(card.work) && card.work.state !== "quiet" && !stuck.has(card));
    const chats = open.filter(({ work }) => work.kind === "agent");
    // A chat stands in its work's row, or in what needs the owner.
    const named = new Set([...tasks, ...stuck].map(({ project, chat }) => `${project.dir} ${chat?.id ?? ""}`));
    const alone = chats.filter(({ project, work }) => !named.has(`${project.dir} ${work.id}`));
    return {
        running: [...tasks, ...alone.filter(({ work }) => work.state === "running")],
        quiet: [...alone.filter(({ work }) => work.state !== "running"), ...open.filter(({ work }) => work.kind === "work" && work.state === "quiet")],
        up: open.filter(({ work }) => isUp(work)),
        finished: top.filter(({ work, chat }) => work.ended !== null && (work.kind === "work" || (work.kind !== "agent" && chat === null))).toSorted(inOrder),
    };
}
/** The step a piece of work is at, among its own steps: those within a step don't count. Nothing when no step runs. */
export function stepOf({ steps }) {
    const own = steps.filter(({ number }) => !number.includes("."));
    const place = own.findIndex(({ state }) => state === "running");
    const step = own[place];
    return step === undefined ? null : { place: place + 1, total: own.length, title: step.title };
}
/** The work a chat started, whatever holds it. */
export const inChatOf = (cards, { work, project }) => cards.filter((card) => card.project.dir === project.dir && card.chat?.id === work.id).toSorted(inOrder);
/** Whether it can be taken off the monitor: what is over, and work an agent named. */
export const canDismiss = ({ work }) => (work.ended !== null || work.kind === "work") && !work.dismissed;
/** Whether the owner can say how it stands. The harness sees for itself when a chat, a sub-agent or a command is over. */
export const canMark = (card) => card.work.kind === "work" && canDismiss(card);
/** Whether it is a command that runs with nothing to count, such as a server. It is up, and nobody can say how far it is. */
export const isUp = ({ kind, state, percent }) => kind === "command" && state === "running" && percent === null;
/** How much was handled, in words. Nothing for a bare percentage, which is shown as one. */
export function countWord(count) {
    if (count === null || count.unit === "%") {
        return null;
    }
    const done = count.done.toLocaleString();
    if (count.total === null) {
        return count.unit === null ? done : m.monitor_count_unit({ done, unit: count.unit });
    }
    const total = count.total.toLocaleString();
    return count.unit === null ? m.monitor_count_of({ done, total }) : m.monitor_count_of_unit({ done, total, unit: count.unit });
}
/** A length of time in milliseconds, in words. Under a minute counts as one. */
export const lasting = (milliseconds) => duration(Math.max(1, Math.round(milliseconds / 60_000)));
/** Whether there is a share to show: not for a command that is up, nor for work that ended without one. */
export const hasShare = (work) => !isUp(work) && (work.ended === null || work.percent !== null);
/** The time that says most about work, and its words: when it ended or started, how long it is up, or how long it gave no sign of life. */
export function sinceWord(work, now) {
    const { started, ended, lastSign, state } = work;
    if (ended !== null) {
        return { time: ended, text: m.monitor_ended({ ago: ago(ended, now) }) };
    }
    if (state === "stalled" || state === "quiet") {
        const words = state === "quiet" ? m.monitor_no_update : m.monitor_quiet;
        return { time: lastSign, text: words({ duration: lasting(now - ms(lastSign)) }) };
    }
    return { time: started, text: isUp(work) ? m.monitor_running_for({ duration: lasting(now - ms(started)) }) : m.monitor_started({ ago: ago(started, now) }) };
}
/** Why named work does not go on without the owner. */
export function whyStuck({ waitsFor, state, lastSign }, now) {
    if (waitsFor !== null) {
        return m.monitor_waits_for({ what: waitsFor.what });
    }
    return state === "stalled" ? m.monitor_quiet({ duration: lasting(now - ms(lastSign)) }) : m.now_stopped_mid_work();
}
/** Whether it is a chat that finished its turn, however long ago that was: nothing in it is wrong or on its way. */
export const isQuietChat = ({ kind, ended, state }) => kind === "agent" && ended === null && state !== "running";
