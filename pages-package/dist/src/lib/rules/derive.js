import { m } from "../../paraglide/messages.js";
/** The status word for each check status, and the signal colour it shows in. */
export const CHECK_STATUS = {
    fine: { get word() { return m.derive_check_healthy(); }, tone: "run" },
    silent: { get word() { return m.derive_check_silent(); }, tone: "idle" },
    broken: { get word() { return m.derive_check_broken(); }, tone: "stop" },
    slow: { get word() { return m.derive_check_slow(); }, tone: "stop" },
    noisy: { get word() { return m.derive_check_noisy(); }, tone: "stop" },
};
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
export const ms = (time) => Date.parse(time);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** The session a session id belongs to, also an earlier id of a chat its host restarted. */
export function sessionWithId(sessions, id) {
    return id === null || id === undefined ? undefined : sessions.find((session) => session.ids.includes(id));
}
/** A chat's title, such as the name given with /rename. */
export const sessionName = ({ title }) => title ?? m.chat_untitled();
/**
 * Every chat of an agent, with its check runs, the tasks it claimed and their commits, the last active first. The harness
 * gives each chat's title, its signal, and when its agent last wrote its transcript: the only sign of work the log misses,
 * since tool calls that every check let through aren't logged. A session without a real id was made by a test.
 */
export function sessionsOf(data) {
    const bySession = Map.groupBy(data.events, ({ session }) => session);
    return data.sessions
        .filter(({ session }) => UUID.test(session))
        .map((view) => {
        const id = view.session;
        const ids = [id, ...view.earlier];
        // A session noted at its start has no check run until its first hook's checks are logged.
        const events = ids.flatMap((one) => bySession.get(one) ?? []).toSorted((a, b) => ms(a.time) - ms(b.time));
        const first = view.firstSeen;
        const last = [first, events.at(-1)?.time, view.lastActive].filter((time) => typeof time === "string").reduce((latest, time) => (ms(time) > ms(latest) ? time : latest));
        const tasks = data.tasks.filter((task) => task.claims.some((claim) => ids.includes(claim.session)));
        const claimedLast = (task) => Math.max(...task.claims.filter((claim) => ids.includes(claim.session)).map((claim) => ms(claim.time ?? first)));
        tasks.sort((a, b) => claimedLast(b) - claimedLast(a));
        const taskIds = new Set(tasks.map((task) => task.id));
        const commits = data.commits.filter((commit) => commit.task !== null && taskIds.has(commit.task) && ms(commit.time) >= ms(first) && ms(commit.time) <= ms(last) + 5 * MINUTE);
        const currentTask = tasks.find((task) => task.status === "In Progress") ?? null;
        return { id, ids, name: sessionName(view), agent: view.agent, first, last, signal: view.signal, events, tasks, currentTask, commits, view };
    })
        .toSorted((a, b) => ms(b.last) - ms(a.last));
}
export const SIGNAL_WORDS = {
    get working() { return m.derive_signal_working(); },
    get waiting() { return m.derive_signal_waiting(); },
    get blocked() { return m.trace_legend_blocked(); },
    get idle() { return m.derive_signal_idle(); },
    get ended() { return m.strips_col_ended(); },
};
export function duration(minutes) {
    if (minutes < 60) {
        return m.derive_minutes({ minutes });
    }
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return rest === 0 ? m.derive_hours({ hours }) : m.derive_hours_minutes({ hours, minutes: rest });
}
export function ago(time, now) {
    if (time === null || time === "") {
        return m.derive_never();
    }
    const diff = now - ms(time);
    if (diff < MINUTE) {
        return m.derive_just_now();
    }
    if (diff < HOUR) {
        return m.derive_minutes_ago({ count: Math.round(diff / MINUTE) });
    }
    if (diff < DAY) {
        return m.derive_hours_ago({ count: Math.round(diff / HOUR) });
    }
    return m.derive_days_ago({ count: Math.round(diff / DAY) });
}
export function clock(time) {
    return new Date(time).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
/** Who wrote a text and when, as far as that is known, after the name of its kind when it has one. */
export function signed({ author, time }, kind = null) {
    return [kind, author, time === null ? null : clock(time)].filter((part) => part !== null).join(", ");
}
/** The time of day to the second, for steps a few seconds apart. */
export function timeOfDay(time) {
    return new Date(time).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
/** Tasks in the order a person reads a list of them: by number, subtasks after their parent. */
export function byNumber(a, b) {
    const parts = (id) => id.replace(/^TASK-/, "").split(".").map(Number);
    const left = parts(a.id);
    const right = parts(b.id);
    for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
        const diff = (left[index] ?? -1) - (right[index] ?? -1);
        if (diff !== 0) {
            return diff;
        }
    }
    return 0;
}
/** Whether the program a chat runs in can take an action. */
export const takes = ({ view }, action) => view.host?.actions.includes(action) === true;
/** A time in a list: the time of day for today, with the date before that. */
export function whenShort(time, now) {
    const iso = new Date(time).toISOString();
    return new Date(time).toDateString() === new Date(now).toDateString() ? timeOfDay(iso) : clock(iso);
}
