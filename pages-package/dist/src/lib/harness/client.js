import { createORPCClient, ORPCError } from "@orpc/client";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import contract from "clover-harness/contract.json";
/** The operations of the harness's server at an address, such as http://127.0.0.1:4747. An app that hands them on can have them under a path of its own. */
export function harnessAt(address) {
    // The harness's build writes this file from its own operations. JSON has no types, so oRPC has its reader name them.
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- what the file holds is only known where it is written
    const operations = contract;
    return createORPCClient(new OpenAPILink(operations, { url: `${address.replace(/\/$/, "")}/api` }));
}
/** An error's message, for a person to read. */
export const messageOf = (error) => (error instanceof Error ? error.message : String(error));
/** Whether the harness answered with a no. Any other failure means the request never got its answer. */
export const isRefusal = (error) => error instanceof ORPCError;
