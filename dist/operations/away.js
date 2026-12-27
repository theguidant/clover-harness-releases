import { z } from "zod";
import { awayFacts, endAway, holdTask, nextMode, startAway, waitForWork } from "../away/away.js";
import { AwayMode, USUAL_MODES } from "../state/away.js";
import { changing, Project, reading, sessionOf } from "./context.js";
const words = z.string().trim().min(1);
const NOT_A_CHAT = "The away mode belongs to one chat, so only the agent of that chat can use it. Type /away in the chat.";
/** The away mode: an agent works alone while its user is away (decision-162). */
export const awayOperations = {
    show: reading
        .output(z.string())
        .meta({ description: "What the away mode of this chat did so far, and what is held for the user" })
        .input(Project)
        .handler(({ input, context }) => awayFacts(context.wiring, input.project, sessionOf(context, NOT_A_CHAT))),
    start: changing
        .output(z.string())
        .meta({ description: "Start the away mode in this chat, or change its modes, time or permission to push while it is on" })
        .input(Project.extend({
        modes: z.array(AwayMode).min(1).default([...USUAL_MODES]).describe("What to work on. The order is always tasks, review, test, prepare"),
        hours: z.number().positive().max(72).default(4).describe("After how many hours the agent stops and reports"),
        words: words.optional().describe("What the user typed besides the modes and the time"),
        push: z.boolean().default(false).describe("Whether the user allowed the agent to push"),
        safe: z.boolean().default(false).describe("Whether the user wants no questions at the start, so every safe answer stands"),
    }))
        .handler(({ input: { project, ...wishes }, context }) => startAway(context.wiring, project, sessionOf(context, NOT_A_CHAT), wishes, Date.now())),
    hold: changing
        .output(z.string())
        .meta({ description: "Hold a task for the user, with what it needs from them" })
        .input(Project.extend({ task: words.describe("The task, such as TASK-12"), why: words.describe("What it needs from the user") }))
        .handler(({ input, context }) => holdTask(context.wiring.workState, input.project, sessionOf(context, NOT_A_CHAT), input.task, input.why)),
    next: changing
        .output(z.string())
        .meta({ description: "End the mode that is on and start the one after it" })
        .input(Project.extend({ what: words.describe("What came of the mode that ends") }))
        .handler(({ input, context }) => nextMode(context.wiring.workState, input.project, sessionOf(context, NOT_A_CHAT), input.what)),
    wait: changing
        .output(z.string())
        .meta({ description: "Let the agent end its turn once, while something it started in the background goes on" })
        .input(Project.extend({ what: words.describe("What it waits for") }))
        .handler(({ input, context }) => waitForWork(context.wiring, input.project, sessionOf(context, NOT_A_CHAT), input.what, Date.now())),
    end: changing
        .output(z.string())
        .meta({ description: "End the away mode of this chat. Prints what the report to the user is made from" })
        .input(Project)
        .handler(({ input, context }) => endAway(context.wiring, input.project, sessionOf(context, NOT_A_CHAT))),
};
