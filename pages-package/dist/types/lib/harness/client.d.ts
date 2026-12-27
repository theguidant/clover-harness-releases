import type { JsonifiedClient } from "@orpc/openapi-client";
import type { Operations } from "clover-harness/operations";
/** Every operation of the harness, called over HTTP. */
export type Harness = JsonifiedClient<Operations>;
/** The operations of the harness's server at an address, such as http://127.0.0.1:4747. An app that hands them on can have them under a path of its own. */
export declare function harnessAt(address: string): Harness;
/** An error's message, for a person to read. */
export declare const messageOf: (error: unknown) => string;
/** Whether the harness answered with a no. Any other failure means the request never got its answer. */
export declare const isRefusal: (error: unknown) => boolean;
