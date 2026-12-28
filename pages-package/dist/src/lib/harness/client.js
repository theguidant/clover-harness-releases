import { createORPCClient, ORPCError } from "@orpc/client";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import contract from "clover-harness/contract.json";
/**
 * The operations of the harness's server at an address, such as http://127.0.0.1:4747. An app that hands them on can have
 * them under a path of its own. Every call goes through `fetch`, the stream of changes too; the global one when none is given.
 */
export function harnessAt(address, fetch) {
    // The harness's build writes this file from its own operations. JSON has no types, so oRPC has its reader name them.
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- what the file holds is only known where it is written
    const operations = contract;
    const url = `${address.replace(/\/$/, "")}/api`;
    return createORPCClient(new OpenAPILink(operations, fetch === undefined ? { url } : { url, fetch: (request) => fetch(request) }));
}
/** An error's message, for a person to read. */
export const messageOf = (error) => (error instanceof Error ? error.message : String(error));
/** Whether the harness answered with a no. Any other failure means the request never got its answer. */
export const isRefusal = (error) => error instanceof ORPCError;
