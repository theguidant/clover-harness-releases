import type { IncomingMessage } from "node:http";
import type { Harness } from "../package.js";
/** Where a request comes from, by the headers a browser sets and a page cannot change. */
export type Sender = 
/** A page this server sent. */
"own-page"
/** A page of another site, or one that reached this machine through another name. */
 | "other-page"
/** Something that is no browser. It can send any header it likes, so this is no proof of who it is. */
 | "program";
/**
 * Who sent a request: the check of the Origin and Host headers OWASP describes against requests from other sites. A
 * browser names the origin of the page on every change; a read of the same site names none.
 */
export declare function senderOf({ headers: { origin, host } }: IncomingMessage): Sender;
/** The project a call names in its input. Nothing for a call that is about this machine. */
export declare function projectIn(input: unknown): string | undefined;
/** Refuses a project that is not on this machine's list, so a call reaches no other folder. */
export declare function onTheList(project: string, { sharedDir }: Harness): void;
/** The version a project is set up with, when it is another than this one. */
export declare function otherVersionOf(project: string, { version }: Harness): string | undefined;
