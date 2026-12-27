import { knownSessions } from "../state/sessions.js";
import { readSideNote } from "../state/side-chats.js";
import { conversationsOf, placeOf } from "./conversations.js";
/** The noted session a session was copied from, as its agent's transcript names it. Nothing for one that is no copy. */
function sourceOf(record, records, parts) {
    const source = record.transcript === undefined ? undefined : parts.agentFor(record.agent).copies?.source(record.transcript);
    return source === undefined ? undefined : records.find(({ session }) => session === source);
}
/**
 * What is known of a session as a side chat: noted before, opened by the harness, or found out from where it runs. A copy
 * in another place than the session it was copied from is a side chat. One in the same place is that session, going on
 * after its host restarted it, so it is a side chat only when that one was. Where the place of either is not known, a copy
 * the harness did not open is taken as an ordinary chat.
 */
function noteOf(projectDir, session, records, parts) {
    const noted = readSideNote(projectDir, session);
    const record = records.find((known) => known.session === session);
    if (noted !== undefined || record === undefined) {
        return noted;
    }
    const fresh = (main) => ({ main, told: false, ended: false });
    if (record.sideOf !== undefined) {
        return fresh(record.sideOf);
    }
    const source = sourceOf(record, records, parts);
    if (source === undefined) {
        return undefined;
    }
    const [here, there] = [placeOf(record, parts.hosts), placeOf(source, parts.hosts)];
    if (here === undefined || there === undefined) {
        return undefined;
    }
    return here === there ? noteOf(projectDir, source.session, records, parts) : fresh(source.session);
}
/** What is known of a session that is a side chat now. Nothing for any other, or for one the user made an ordinary chat. */
export function sideChat(projectDir, session, parts) {
    const note = noteOf(projectDir, session, knownSessions(projectDir), parts);
    return note?.ended === true ? undefined : note;
}
/** Every session of the conversation a session belongs to, oldest first: the last is the one its agent runs as now. */
export function conversationWith(projectDir, session, parts) {
    const found = conversationsOf(knownSessions(projectDir), parts.hosts).find((records) => records.some((record) => record.session === session));
    return found?.map((record) => record.session) ?? [session];
}
/** The session whose side chat a session is, by the id that one runs as now. Nothing for an ordinary chat. */
export function mainOf(projectDir, session, parts) {
    const main = sideChat(projectDir, session, parts)?.main;
    return main === undefined ? undefined : (conversationWith(projectDir, main, parts).at(-1) ?? main);
}
