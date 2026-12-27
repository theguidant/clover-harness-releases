import { statSync } from "node:fs";
import { fileEnd } from "../files/file-part.js";
import { mainOf } from "../hosts/side-chats.js";
import { checkLines } from "../log/log.js";
import { turnIsOver } from "../log/runs.js";
import { openFiles } from "../tools/open-files.js";
import { knownSessions } from "../state/sessions.js";
import { heardAt, holdersOf, QUIET_AFTER_MS, withHeld } from "./holders.js";
import { dismissedAt, percentOf, pictureOf } from "./picture.js";
import { lastPrinted, printedCount } from "./printed-count.js";
import { Monitored } from "./shown.js";
import { allKept, keep, keptOf } from "./store.js";
/** A sub-agent, an agent in its turn or a command that counts gives no sign of life for this long: it is stalled. */
const STALLED_AFTER_MS = 10 * 60 * 1000;
/** After a session has been quiet for this long, what it left open is taken as cancelled. */
const GONE_AFTER_MS = 24 * 60 * 60 * 1000;
/** A command that printed nothing for this long is looked up: is any program still writing to its output? */
const ASKED_AFTER_MS = 60 * 1000;
/** A command's speed says something about the time left only after it ran for a while. */
const SPEED_AFTER_MS = 5000;
/** A check of the harness that ends sooner than this is not shown: every finish and commit runs several. */
const SHORT_CHECK_MS = 5000;
/** How much is shown of the call an agent waits on. */
const DOING_LENGTH = 200;
/** How much of the end of a command's output is read for its count. */
const OUTPUT_TAIL_BYTES = 4096;
/** The place read in a transcript is noted again after this much, when nothing in it was worth a line. */
const NOTE_AFTER_BYTES = 1024 * 1024;
/** When a file last changed, in milliseconds. Nothing when it is not there. */
function changedAt(file) {
    return file === null ? undefined : statSync(file, { throwIfNoEntry: false })?.mtimeMs;
}
function followable(record, agents) {
    const transcripts = record === undefined ? undefined : agents.agentFor(record.agent).transcripts;
    const transcript = record?.transcript;
    const activeAt = changedAt(transcript ?? null);
    if (transcripts === undefined || transcript === undefined || activeAt === undefined) {
        return undefined;
    }
    return {
        background: transcripts.background,
        transcript,
        title: transcripts.title(transcript),
        activeAt,
        doing: (subAgent) => {
            const open = transcripts.doing(transcript, subAgent);
            // A call can hold a whole script, of which its first line is enough here.
            return open === undefined ? null : { what: open.what.trim().replace(/\n[\s\S]*/, "").slice(0, DOING_LENGTH), since: open.since };
        },
    };
}
/** Work that is open and hangs under nothing yet, set under the sub-agent whose own transcript shows its start. */
function placedUnder(lines, { background, transcript }) {
    const works = pictureOf(lines);
    const subAgents = works.filter((one) => one.subAgent !== null);
    return works
        .filter((one) => one.kind === "work" && one.ended === null && one.under === null)
        .flatMap(({ id }) => {
        const under = subAgents.find(({ subAgent }) => subAgent !== null && background.subAgentSaid(transcript, subAgent, `Work ${id} is running`));
        return under === undefined
            ? []
            : [
                {
                    what: "placed",
                    id,
                    time: new Date().toISOString(),
                    under: under.id,
                },
            ];
    });
}
/**
 * Reads on in a session's transcript and keeps what it tells of work in the background. The files of the monitor are
 * the only thing this changes, and reading twice at once does no harm, since a line kept twice counts once.
 */
function follow(projectDir, session, from) {
    const kept = keptOf(projectDir, session);
    const { lines, upTo } = from.background.since(from.transcript, kept.upTo);
    const added = [...lines, ...placedUnder([...kept.lines, ...lines], from)];
    if (added.length > 0 || Math.abs(upTo - kept.upTo) > NOTE_AFTER_BYTES) {
        keep(projectDir, session, added, upTo);
    }
    return { session, lines: [...kept.lines, ...added], upTo };
}
/** The output files of open commands that fell silent and that no program has open. None when the system can't tell. */
function leftBy(works, now) {
    const silent = works.flatMap(({ kind, ended, output }) => {
        const changed = kind === "command" && ended === null ? changedAt(output) : undefined;
        return output !== null && changed !== undefined && now - changed > ASKED_AFTER_MS ? [output] : [];
    });
    const open = openFiles(silent);
    return new Set(open === undefined ? [] : silent.filter((file) => !open.has(file)));
}
/** How a main agent stands: at work in its turn, waiting for the user after it, silent for too long, or gone. */
function agentState({ now, activeAt, turnOver }) {
    const quiet = now - activeAt;
    if (quiet > GONE_AFTER_MS) {
        return "cancelled";
    }
    return turnOver ? "waiting" : quiet > STALLED_AFTER_MS ? "stalled" : "running";
}
/** How an open sub-agent or command stands, by what it wrote or printed. */
function openBackground(work, around) {
    const { now, activeAt, from, left } = around;
    const file = work.kind === "command" ? work.output : from === undefined || work.subAgent === null ? null : from.background.subAgentFile(from.transcript, work.subAgent);
    const changed = changedAt(file);
    const lastSign = Math.max(changed ?? 0, Date.parse(work.lastLine));
    const said = work.kind === "command" && file !== null && changed !== undefined ? fileEnd(file, OUTPUT_TAIL_BYTES).text : "";
    const count = printedCount(said) ?? null;
    const share = count?.total ? count.done / count.total : null;
    const seen = {
        lastSign: new Date(lastSign).toISOString(),
        count,
        percent: share === null ? null : percentOf(share),
        printed: lastPrinted(said) ?? null,
        doing: work.subAgent === null ? null : (from?.doing(work.subAgent) ?? null),
        secondsLeft: null,
    };
    if (now - Math.max(activeAt, lastSign) > GONE_AFTER_MS || (work.kind === "command" && file !== null && (changed === undefined || left.has(file)))) {
        return { ...seen, state: "cancelled" };
    }
    // A command that prints no count may be a server, whose silence means nothing.
    if ((work.kind === "sub-agent" || share !== null) && now - lastSign > STALLED_AFTER_MS) {
        return { ...seen, state: "stalled" };
    }
    const ran = lastSign - Date.parse(work.started);
    return {
        ...seen,
        state: "running",
        secondsLeft: share !== null && share > 0 && ran > SPEED_AFTER_MS ? Math.round((ran * (1 - share)) / share / 1000) : null,
    };
}
/** Whether a program is still running, by the number the system gave it. */
function runs(program) {
    try {
        // Signal 0 does nothing to the program. It only asks whether it is there.
        process.kill(program, 0);
        return true;
    }
    catch (error) {
        // Someone else's program may not be signalled, and is there all the same.
        return error instanceof Error && "code" in error && error.code === "EPERM";
    }
}
/** How an open run of a check stands: it goes on for as long as the program that runs it. */
function openCheck(work) {
    const seen = { lastSign: work.lastLine, count: work.count, percent: work.percent, secondsLeft: null };
    return { ...seen, state: work.process !== null && runs(work.process) ? "running" : "cancelled" };
}
/** Whether a piece of work is a run of a check that took no time worth showing. */
function isShortCheck({ kind, started, ended }, now) {
    return kind === "check" && (ended === null ? now : Date.parse(ended)) - Date.parse(started) < SHORT_CHECK_MS;
}
/** How open work that an agent reported stands: as the sub-agent or the session it belongs to. Its own word that it waits comes first. */
function openReported(work, around, under, othersRun) {
    const seen = {
        lastSign: work.lastLine,
        count: work.count,
        percent: work.percent,
        secondsLeft: null,
    };
    const holder = under === undefined ? agentState(around) : under.ended === null ? under.state : "cancelled";
    if (holder === "cancelled" || holder === "stalled") {
        return { ...seen, state: holder };
    }
    return {
        ...seen,
        state: work.state === "waiting" || (holder === "waiting" && !othersRun) ? "waiting" : "running",
    };
}
/** The mean of the percentages, each counting the same. Nothing when there is none. */
function meanOf(works) {
    const shares = works.flatMap(({ percent }) => (percent === null ? [] : [percent]));
    return shares.length === 0 ? null : Math.floor(shares.reduce((sum, share) => sum + share, 0) / shares.length);
}
/**
 * How much an agent or a sub-agent has done: the mean of what is open under it and counts. While it runs, finished work
 * says nothing of that. Once it waits with nothing open, the work it named last shows how far it came. Nothing when
 * nobody knows.
 */
function shareOf(id, state, shown) {
    const parts = [...shown.values()].filter(({ parent }) => parent === id);
    const open = parts.filter((one) => one.ended === null && one.state !== "quiet");
    if (open.length > 0 || state === "running") {
        return meanOf(open);
    }
    const ended = parts.filter(({ kind }) => kind === "work");
    return meanOf(ended.toSorted((a, b) => a.lastSign.localeCompare(b.lastSign)).slice(-1));
}
/** The lines of one session: the agent's own, when its session is known, then each piece of work in it. */
function linesOf(session, works, record, around, label) {
    const parent = record === undefined ? null : session;
    // Work outside any session comes from scripts that know nothing of each other.
    const holders = session === null ? new Map() : holdersOf(works);
    const shown = new Map();
    const show = (work, seen) => {
        const holder = holders.get(work.id);
        shown.set(work.id, Monitored.parse({
            ...work,
            session,
            parent: holder?.id ?? work.under ?? parent,
            within: holder?.step ?? null,
            dismissed: false,
            lastSign: work.lastLine,
            secondsLeft: null,
            printed: null,
            doing: null,
            program: null,
            sideOf: null,
            ...seen,
            // Nobody noted when it was cancelled, so its last sign of life is the nearest to it.
            ended: seen?.state === "cancelled" ? seen.lastSign : work.ended,
        }));
    };
    for (const work of works.filter((one) => one.kind !== "work")) {
        show(work, work.ended !== null ? undefined : work.kind === "check" ? openCheck(work) : openBackground(work, around));
    }
    const othersRun = [...shown.values()].some((one) => one.state === "running" && one.kind === "sub-agent");
    for (const work of works.filter((one) => one.kind === "work")) {
        show(work, work.ended === null ? openReported(work, around, work.under === null ? undefined : shown.get(work.under), othersRun) : undefined);
    }
    for (const work of works.filter(({ kind, state, ended }) => kind === "work" && state === "running" && ended === null)) {
        const one = shown.get(work.id);
        const under = work.under === null ? undefined : shown.get(work.under);
        const active = under === undefined ? around.activeAt : Date.parse(under.lastSign);
        if ((one?.state === "running" || one?.state === "waiting") && active - heardAt(work, works, holders, around.now) > QUIET_AFTER_MS) {
            shown.set(work.id, { ...one, state: "quiet" });
        }
    }
    // The innermost work first, since each counts for the step that holds it.
    for (const { id } of works.filter(({ kind }) => kind === "work").toSorted((a, b) => b.started.localeCompare(a.started))) {
        const one = shown.get(id);
        if (one !== undefined) {
            shown.set(id, withHeld(one, [...shown.values()].filter((held) => held.parent === id)));
        }
    }
    for (const one of [...shown.values()].filter(({ kind, ended }) => kind === "sub-agent" && ended === null)) {
        shown.set(one.id, { ...one, percent: shareOf(one.id, one.state, shown) });
    }
    if (record === undefined || session === null) {
        return [...shown.values()];
    }
    const own = agentState(around);
    // A session that was left is over, and nothing about it went wrong.
    const state = own === "cancelled" ? "done" : own === "waiting" && othersRun ? "running" : own;
    const lastSign = new Date(around.activeAt).toISOString();
    return [
        {
            id: session,
            kind: "agent",
            title: around.from?.title ?? label,
            task: null,
            state,
            percent: state === "done" ? 100 : shareOf(session, state, shown),
            steps: [],
            count: null,
            waitsFor: null,
            note: null,
            byUser: false,
            started: record.firstSeen,
            ended: state === "done" ? lastSign : null,
            session,
            parent: null,
            within: null,
            dismissed: false,
            lastSign,
            secondsLeft: null,
            printed: null,
            doing: own === "running" || own === "stalled" ? (around.from?.doing() ?? null) : null,
            program: state === "done" ? null : around.program,
            sideOf: around.sideOf,
        },
        ...shown.values(),
    ];
}
/** The program a session runs in, by its name, when that has a way to bring the session to the front. */
function programOf(record, hosts) {
    const host = hosts.find(({ id }) => id === record?.host?.id);
    return host?.show === undefined ? null : host.label;
}
/** When anything was last heard of a session, from the monitor's own lines. */
function lastHeard({ lines }, record) {
    // What somebody marked or dismissed says nothing of the session itself.
    const heard = lines.filter((line) => line.what !== "dismissed" && line.what !== "restored" && !("by" in line));
    return Math.max(...[...heard.map((line) => line.time), ...(record === undefined ? [] : [record.firstSeen])].map((time) => Date.parse(time)), 0);
}
/**
 * A session that continues another starts with a copy of its transcript, so the same work is told of in both. It belongs
 * to the session that saw it end, or else to the first one, where it ran. The sessions come oldest first.
 */
function withoutCopies(sessions) {
    const owners = new Map();
    for (const ended of [true, false]) {
        for (const known of sessions) {
            for (const { id } of known.works.filter((work) => (work.ended !== null) === ended && !owners.has(work.id))) {
                owners.set(id, known);
            }
        }
    }
    return sessions.map((known) => ({ ...known, works: known.works.filter(({ id }) => owners.get(id) === known) }));
}
/**
 * Every piece of work the monitor knows in a project, with how it stands now. First reads on in the transcript of each
 * session, so work in the background is there without any agent reporting it.
 */
export function monitored(projectDir, wiring, now) {
    const records = new Map(knownSessions(projectDir).map((record) => [record.session, record]));
    const lastRuns = new Map();
    for (const line of checkLines(projectDir)) {
        if (line.session !== undefined) {
            lastRuns.set(line.session, line);
        }
    }
    const keptBefore = new Map(allKept(projectDir).map((kept) => [kept.session, kept]));
    const noted = [...records.keys()].map((session) => [session, keptBefore.get(session) ?? { session, lines: [], upTo: 0 }]);
    const sessions = new Map([...noted, ...keptBefore]);
    const followed = [...sessions.values()].map((known) => {
        const record = known.session === null ? undefined : records.get(known.session);
        const from = followable(record, wiring);
        const kept = from === undefined || known.session === null ? known : follow(projectDir, known.session, from);
        return { kept, record, from, works: pictureOf(kept.lines).filter((work) => !isShortCheck(work, now)) };
    });
    const nameOf = (session) => {
        const known = followed.find(({ kept }) => kept.session === session);
        return known?.from?.title ?? (known?.record === undefined ? session : wiring.agentFor(known.record.agent).label);
    };
    const sideOf = (session) => {
        const main = session === null ? undefined : mainOf(projectDir, session, wiring);
        return main === undefined ? null : { session: main, title: nameOf(main) };
    };
    // The newest session is shown first, and copies are looked for from the oldest on.
    return withoutCopies(followed.toReversed())
        .toReversed()
        .flatMap(({ kept, record, from, works }) => {
        const { session, lines } = kept;
        if (from === undefined && lines.length === 0) {
            // Nothing can be read of it and nothing was reported, so there is nothing to say of how it stands.
            return [];
        }
        const activeAt = from?.activeAt ?? lastHeard(kept, record);
        const last = session === null ? undefined : lastRuns.get(session);
        const around = {
            now,
            activeAt,
            turnOver: last !== undefined && turnIsOver(last, activeAt),
            from,
            left: leftBy(works, now),
            program: programOf(record, wiring.hosts),
            sideOf: sideOf(session),
        };
        const dismissed = dismissedAt(lines);
        return linesOf(session, works, record, around, record === undefined ? "" : wiring.agentFor(record.agent).label).map((one) => ({
            ...one,
            dismissed: one.ended !== null && (dismissed.get(one.id) ?? 0) >= Date.parse(one.ended),
        }));
    });
}
/** Reads on in one session's transcript, so what its agent started is kept also when nobody looks at the monitor. */
export function followSession(projectDir, session, agents) {
    const from = followable(knownSessions(projectDir).find((record) => record.session === session), agents);
    if (from !== undefined) {
        follow(projectDir, session, from);
    }
}
