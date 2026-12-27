import type { Wiring } from "../wiring.js";
import { type SideNote } from "../state/side-chats.js";
type Parts = Pick<Wiring, "agentFor" | "hosts">;
/** What is known of a session that is a side chat now. Nothing for any other, or for one the user made an ordinary chat. */
export declare function sideChat(projectDir: string, session: string, parts: Parts): SideNote | undefined;
/** Every session of the conversation a session belongs to, oldest first: the last is the one its agent runs as now. */
export declare function conversationWith(projectDir: string, session: string, parts: Pick<Parts, "hosts">): string[];
/** The session whose side chat a session is, by the id that one runs as now. Nothing for an ordinary chat. */
export declare function mainOf(projectDir: string, session: string, parts: Parts): string | undefined;
export {};
