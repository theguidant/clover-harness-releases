import { isAbsolute } from "node:path";
import { ORPCError, os, ValidationError } from "@orpc/server";
import { z } from "zod";
import { agentIn } from "../agents/agent.js";
import { messageOf } from "../errors.js";
/**
 * The start of every operation: each one is handed the context above. An operation that fails says why in plain words,
 * and every way of access passes those words on as they are.
 */
const operation = os.$context().use(async ({ next }) => {
    try {
        return await next();
    }
    catch (error) {
        if (error instanceof ORPCError) {
            throw error;
        }
        throw new ORPCError("OPERATION_FAILED", { status: 422, message: messageOf(error), cause: error });
    }
});
/** An operation that only reads. Over HTTP it is a GET, with its input in the query. */
export const reading = operation.route({ method: "GET" });
/** An operation that changes the project, the machine's list or a running session. Over HTTP it is a POST. */
export const changing = operation.route({ method: "POST" });
/** The plain words of a failed call: the operation's own, or each thing wrong with what it was given. */
export function failureText(error) {
    if (error instanceof ORPCError) {
        return error.cause instanceof ValidationError ? error.cause.issues.map((issue) => issue.message).join("\n") : error.message;
    }
    return messageOf(error);
}
/** The project an operation works in, as an absolute folder. Each way of access resolves the folder it was given. */
export const Project = z.object({
    project: z.string().refine(isAbsolute, "The project folder must be an absolute path.").describe("The project folder, as an absolute path"),
});
/** The chat a call comes from, for what belongs to one chat. A call from anywhere else is refused in the given words. */
export function sessionOf({ wiring, env }, refusal) {
    const session = agentIn(wiring.agents, env)?.session;
    if (session === undefined) {
        throw new Error(refusal);
    }
    return session;
}
