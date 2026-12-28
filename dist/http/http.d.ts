import { type Server } from "node:http";
import { type OperationContext } from "../operations/context.js";
/** Where the operations are served: each at its own path below this, such as /api/work/read. */
export declare const API_PREFIX = "/api";
/** The API's name in its OpenAPI document, by which another program knows the harness serves at an address. */
export declare const API_TITLE = "Clover Harness";
/** Where the API's OpenAPI document is served. */
export declare const DOCUMENT_PATH = "/openapi.json";
/** Only this machine reaches the API: it has no sign-in yet (decision-148). */
export declare const API_HOST = "127.0.0.1";
/** The port the API is served on when none is given. My own pick: one no common tool takes. */
export declare const API_PORT = 4747;
/** The port a server listens on. */
export declare function portOf(server: Server): number;
/** Who started a server: a person, whose server takes a change of settings from this machine as theirs, or an agent. */
type StartedBy = "user" | "agent";
/**
 * The OpenAPI document of every operation, for the harness version given. A server adds who started it, in `x-started-by`,
 * so another app can tell whether a change of settings it passes on will be taken (decision-186).
 */
export declare function apiDocument(version: string, startedBy?: StartedBy): Promise<unknown>;
/** What the server is started with. */
export interface Serving {
    port: number;
    /** The folder of the dashboard's pages, served at every address that is not the API's. None serves the API alone. */
    pagesDir?: string;
    /** Whether a person started it. A change from this machine is then that person's (decision-96, decision-148, decision-186). */
    startedByPerson?: boolean;
    /** Stops the server: it takes nothing new, cuts off what only reads, and closes once the changes under way are made. */
    stopping?: AbortSignal;
}
/**
 * Serves every operation over HTTP on this machine, as REST with an OpenAPI document, for every project on the machine's
 * list. On a server a person started, a call from this machine is that person's, from its own pages or passed on by another
 * program such as Clover (decision-186). On one an agent started, a call is a program's: setup refuses a change of
 * settings or checks from it, as from an agent (decision-96). A change in a project of another version is made by that version (decision-182).
 */
export declare function serveApi(context: Omit<OperationContext, "caller">, { port, pagesDir, startedByPerson, stopping }: Serving): Promise<Server>;
export {};
