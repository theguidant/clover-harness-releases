import { z } from "zod";
import { existsSync, statSync } from "node:fs";
import { saidBy } from "../tools/run.js";
import { checkLines } from "../log/log.js";
import { signalOf } from "../log/runs.js";
import { Signal } from "../printed.js";
import { knownSessions, sessionRecord } from "../state/sessions.js";
import { shellWord } from "../invocation/invocation.js";
import { conversationsOf } from "./conversations.js";
import { mainOf } from "./side-chats.js";
import { actionsOf, commandsFor, hostById, HostAction, HostOpens } from "./host.js";
/** How long one command to a session host may take. */
const HOST_TIME_LIMIT_MS = 15_000;
/** A session as a screen shows it: whether its transcript can be read, and what its host can do to it. */
export const SessionView = z.object({
    session: z.string(),
    /** Whether the hooks noted the session. One the log alone names has no transcript, host or title. */
    noted: z.boolean(),
    agent: z.string(),
    firstSeen: z.string(),
    transcript: z.boolean(),
    /** When the agent last wrote to its transcript: its last sign of work. Nothing without a transcript there to read. */
    lastActive: z.string().nullable(),
    /** The session's title from its agent's transcript, such as the name the person gave it. Nothing when it has none. */
    title: z.string().nullable(),
    /** The command that continues the session in a new terminal, from its agent, after going to the project's folder. Nothing for an agent that can't. */
    resume: z.string().nullable(),
    /**
     * `where` is the place its host says the session is open now, such as "clover-harness, main harness chat". Nothing when
     * the host can't be asked, the session's last activity is over a day old, or the host gave no place. `opens` is what
     * Show brings forward: the session itself or only its workspace. Show is among the actions only when it can work: the
     * host can't be asked where the session is, or it said where.
     */
    host: z
        .object({ id: z.string(), label: z.string(), actions: z.array(HostAction), where: z.string().nullable(), opens: HostOpens })
        .nullable(),
    /** Whether its agent is working, waiting for the person, stopped by a check, quiet, or done. */
    signal: Signal,
    /** When its hooks last ran a check: since then a stopped chat has been stopped. Nothing when none ran. */
    lastCheck: z.string().nullable(),
    /** The earlier session ids of the same conversation, oldest first, such as a chat the host restarted: its runs and claims are this session's too. */
    earlier: z.array(z.string()),
    /** Whether its agent can copy it, so a side chat of it can be opened. */
    copies: z.boolean(),
    /** The session whose side chat it is, by the id that one runs as now. Nothing for an ordinary chat. */
    sideOf: z.string().nullable(),
});
/** When a transcript file last changed, or nothing when it is not there. */
function changedAt(file) {
    return file === undefined || !existsSync(file) ? null : statSync(file).mtime.toISOString();
}
/** The session's title from its transcript, when its agent keeps one and the file is there. */
function titleOf(record, parts) {
    const transcripts = parts.agentFor(record.agent).transcripts;
    return transcripts === undefined || record.transcript === undefined || !existsSync(record.transcript) ? null : (transcripts.title(record.transcript) ?? null);
}
/** How long after its last activity a session's host is still asked where it is open. Older ones are taken as closed. */
const LOCATE_WITHIN_MS = 24 * 60 * 60 * 1000;
/** Where the host says the session is open now. Nothing when the host can't be asked or gave no place. */
function placeOf(host, address, asking) {
    if (host.locate === undefined) {
        return undefined;
    }
    const [program, ...args] = host.locate.command(address);
    const ran = asking.run(program, args, asking.env, HOST_TIME_LIMIT_MS);
    return ran.status === 0 ? host.locate.read(ran.stdout, address) : undefined;
}
/** The agent's command that continues the session, typed after going to the project's folder, where the agent keeps it. */
function resumeOf(projectDir, record, parts) {
    const command = parts.agentFor(record.agent).resumeCommand?.(record.session);
    return command === undefined ? null : `cd ${shellWord(projectDir)} && ${command}`;
}
function viewOf(projectDir, record, noted, earlier, lastRun, parts, asking) {
    const host = record.host === undefined ? undefined : hostById(record.host.id, parts.hosts);
    const lastActive = changedAt(record.transcript);
    const recent = lastActive !== null && asking.now.getTime() - new Date(lastActive).getTime() < LOCATE_WITHIN_MS;
    const place = host === undefined || record.host === undefined || !recent ? undefined : placeOf(host, record.host.address, asking);
    return {
        session: record.session,
        noted,
        agent: record.agent,
        firstSeen: record.firstSeen,
        transcript: record.transcript !== undefined,
        lastActive,
        title: titleOf(record, parts),
        resume: resumeOf(projectDir, record, parts),
        host: host === undefined
            ? null
            : {
                id: host.id,
                label: host.label,
                actions: actionsOf(host).filter((action) => action !== "show" || host.locate === undefined || place !== undefined),
                where: place?.label ?? null,
                opens: place?.opens ?? "session",
            },
        signal: signalOf(lastRun, asking.now.getTime(), lastActive === null ? null : Date.parse(lastActive)),
        lastCheck: lastRun?.time ?? null,
        earlier,
        copies: parts.agentFor(record.agent).copies !== undefined && lastActive !== null,
        sideOf: noted ? (mainOf(projectDir, record.session, parts) ?? null) : null,
    };
}
/**
 * Every session the project knows, as a screen shows it: each one its hooks noted, with where its host says it is open,
 * and each one the check log names whose note was forgotten, from its log lines alone.
 */
export function sessionViews(projectDir, parts, asking) {
    const lines = checkLines(projectDir);
    const lastRuns = new Map(lines.flatMap((line) => (line.session === undefined ? [] : [[line.session, line]])));
    // A conversation the host restarted is shown once, as its latest session, from the first time any of its sessions was seen.
    const conversations = conversationsOf(knownSessions(projectDir), parts.hosts).flatMap((records) => {
        const [first, latest] = [records.at(0), records.at(-1)];
        return first === undefined || latest === undefined ? [] : [{ record: { ...latest, firstSeen: first.firstSeen }, earlier: records.slice(0, -1).map((record) => record.session), latestSeen: latest.firstSeen }];
    });
    const known = new Set(conversations.flatMap(({ record, earlier }) => [record.session, ...earlier]));
    const logged = new Map();
    for (const { session, agent, time } of lines) {
        if (session !== undefined && agent !== undefined && !known.has(session) && !logged.has(session)) {
            logged.set(session, { session, agent, firstSeen: time });
        }
    }
    const lastRunOf = (sessions) => sessions.flatMap((session) => lastRuns.get(session) ?? []).reduce((last, line) => (last === undefined || line.time > last.time ? line : last), undefined);
    return [
        ...conversations
            .toSorted((a, b) => b.latestSeen.localeCompare(a.latestSeen))
            .map(({ record, earlier }) => viewOf(projectDir, record, true, earlier, lastRunOf([record.session, ...earlier]), parts, asking)),
        ...[...logged.values()].map((record) => viewOf(projectDir, record, false, [], lastRuns.get(record.session), parts, asking)),
    ];
}
/** The session's steps from its agent's own transcript, or a plain refusal saying why there are none. */
export function transcriptOf(projectDir, session, parts) {
    const record = sessionRecord(projectDir, session);
    const agent = parts.agentFor(record.agent);
    const transcripts = agent.transcripts;
    if (transcripts === undefined) {
        throw new Error(`${agent.label} keeps no transcript the harness can read.`);
    }
    if (record.transcript === undefined) {
        throw new Error(`The hooks of session ${session} named no transcript.`);
    }
    return transcripts.read(record.transcript);
}
/** Takes an action on a session through its host: one line saying it was done, or a plain refusal with what the host said. */
export function actOn(projectDir, session, action, text, parts, asking) {
    const { run, env, platform } = asking;
    const record = sessionRecord(projectDir, session);
    if (record.host === undefined) {
        throw new Error(`Session ${session} runs in no program the harness can reach: ${parts.hosts.map((known) => known.label).join(", ")}.`);
    }
    const host = hostById(record.host.id, parts.hosts);
    // A host that can say where its agent is open is asked first, so nothing is typed into a terminal whose agent ended.
    const place = placeOf(host, record.host.address, { run, env });
    if (host.locate !== undefined && place === undefined) {
        throw new Error(`${host.label} lists no agent for session ${session} any more: it has ended, or its tab was closed.`);
    }
    const toFront = action === "show" && platform === "darwin" && host.macApp !== undefined ? [["open", "-b", host.macApp]] : [];
    for (const [program, ...args] of [...commandsFor(host, action, record.host.address, text, place), ...toFront]) {
        const ran = run(program, args, env, HOST_TIME_LIMIT_MS);
        if (ran.status !== 0) {
            throw new Error(`${host.label} couldn't ${action} session ${session}. ${saidBy(program, ran)}`);
        }
    }
    return `Done: ${action} on session ${session} through ${host.label}.`;
}
