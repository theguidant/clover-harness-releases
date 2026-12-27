import { type SessionRecord } from "../state/sessions.js";
import { type Host } from "./host.js";
/** The noted sessions of one conversation, oldest first: the last is the one the agent runs as now. */
type Conversation = SessionRecord[];
/** Where a session runs: the same for two sessions in one conversation or one terminal of a host. Nothing for one that runs in no host. */
export declare function placeOf(record: SessionRecord, hosts: readonly Host[]): string | undefined;
/**
 * The noted sessions that are one conversation: the same agent in the same conversation of a host that names its
 * conversations, such as an Orca chat that Orca restarted, which the agent resumes under a new session id.
 * A session whose host names no conversation is a conversation of its own.
 */
export declare function conversationsOf(records: readonly SessionRecord[], hosts: readonly Host[]): Conversation[];
/** The earlier sessions of a session's conversation, oldest first. None for a session that continues none. */
export declare function earlierSessions(projectDir: string, session: string, hosts: readonly Host[]): string[];
export {};
