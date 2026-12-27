import { z } from "zod";
import type { Harness } from "../package.js";
import type { Wiring } from "../wiring.js";
/**
 * Who makes a call. Only a person at a terminal accepts a change of the project's settings or checks (decision-96),
 * so a way of access says "person" only when it can tell one is there, as the terminal can when someone types in it.
 */
type Caller = "person" | "program";
/** What every operation is handed by the way of access that calls it: the terminal, HTTP or MCP. */
export interface OperationContext {
    harness: Harness;
    wiring: Wiring;
    /** The environment of the caller, such as the variables a session host sets. */
    env: Readonly<Record<string, string>>;
    caller: Caller;
}
/** An operation that only reads. Over HTTP it is a GET, with its input in the query. */
export declare const reading: import("@orpc/server").ProcedureBuilder<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("@orpc/server").Schema<unknown, unknown>, Record<never, never>, Record<never, never>>;
/** An operation that changes the project, the machine's list or a running session. Over HTTP it is a POST. */
export declare const changing: import("@orpc/server").ProcedureBuilder<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("@orpc/server").Schema<unknown, unknown>, Record<never, never>, Record<never, never>>;
/** The plain words of a failed call: the operation's own, or each thing wrong with what it was given. */
export declare function failureText(error: unknown): string;
/** The project an operation works in, as an absolute folder. Each way of access resolves the folder it was given. */
export declare const Project: z.ZodObject<{
    project: z.ZodString;
}, z.core.$strip>;
/** The chat a call comes from, for what belongs to one chat. A call from anywhere else is refused in the given words. */
export declare function sessionOf({ wiring, env }: OperationContext, refusal: string): string;
export {};
