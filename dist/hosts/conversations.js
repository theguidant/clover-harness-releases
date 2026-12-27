import { knownSessions } from "../state/sessions.js";
import { hostById } from "./host.js";
/** Oldest first. A session with no transcript comes before all that have one: nothing was said in it, such as when a hook was run by hand. */
function byAge(one, other) {
    return Number(one.transcript !== undefined) - Number(other.transcript !== undefined) || one.firstSeen.localeCompare(other.firstSeen);
}
/** The name of the conversation a session is in, by its host. Nothing for a session whose host names none, or that runs in no host. */
function named({ host }, hosts) {
    const name = host === undefined ? undefined : hostById(host.id, hosts).conversation?.(host.address);
    return name === undefined ? undefined : JSON.stringify([host?.id, name]);
}
/** Where a session runs: the same for two sessions in one conversation or one terminal of a host. Nothing for one that runs in no host. */
export function placeOf(record, hosts) {
    const { host } = record;
    return named(record, hosts) ?? (host === undefined ? undefined : JSON.stringify([host.id, Object.entries(host.address).toSorted()]));
}
/**
 * The noted sessions that are one conversation: the same agent in the same conversation of a host that names its
 * conversations, such as an Orca chat that Orca restarted, which the agent resumes under a new session id.
 * A session whose host names no conversation is a conversation of its own.
 */
export function conversationsOf(records, hosts) {
    const byKey = new Map();
    for (const record of records.toSorted(byAge)) {
        const conversation = named(record, hosts);
        const key = conversation === undefined ? `session:${record.session}` : JSON.stringify([record.agent, conversation]);
        byKey.set(key, [...(byKey.get(key) ?? []), record]);
    }
    return [...byKey.values()];
}
/** The earlier sessions of a session's conversation, oldest first. None for a session that continues none. */
export function earlierSessions(projectDir, session, hosts) {
    const conversation = conversationsOf(knownSessions(projectDir), hosts).find((records) => records.some((record) => record.session === session)) ?? [];
    const at = conversation.findIndex((record) => record.session === session);
    return conversation.slice(0, Math.max(at, 0)).map((record) => record.session);
}
