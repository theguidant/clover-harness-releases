import { z } from "zod";
import { agentIn } from "../agents/agent.js";
import { sideChats } from "../checks/side-chat.js";
import { requireLock } from "../lock/lock.js";
import { latestChat, openBuilder, openSideChat } from "../side-chat/open.js";
import { endSide, handOver, sideText, syncSide } from "../side-chat/side-chat.js";
import { runProgram } from "../tools/run.js";
import { changing, Project, reading, sessionOf } from "./context.js";
const NOT_HERE = "Only the agent of a side chat can use this. Ask for it in that chat.";
/** Stops where the check that keeps a side chat to its role is off: the copy would change the same files as its main chat. */
function mustBeOn(projectDir) {
    if (!requireLock(projectDir).items.some(({ run }) => run.check === sideChats.name)) {
        throw new Error("Side chats are turned off in this project. The user turns them on in the harness settings, on the dashboard or by running setup.");
    }
}
const openingIn = ({ wiring, env }) => ({ wiring, run: runProgram, env });
/** Side chats: a copy of a chat to ask and plan in while its agent works on (decision-169). */
export const sideOperations = {
    show: reading
        .output(z.string())
        .meta({ description: "Whether this chat is a side chat and of which one, or what side chats handed to it" })
        .input(Project)
        .handler(({ input, context }) => sideText(input.project, sessionOf(context, NOT_HERE), context.wiring)),
    open: changing
        .output(z.string())
        .meta({ description: "Open a side chat: a copy of a chat, in a new tab or window, to ask and plan in while its agent works on" })
        .input(Project.extend({ session: z.string().min(1).optional().describe("The session to copy. Without it, the chat this is called from, or the one written in last") }))
        .handler(({ input, context }) => {
        mustBeOn(input.project);
        const session = input.session ?? agentIn(context.wiring.agents, context.env)?.session ?? latestChat(input.project, context.wiring);
        return openSideChat(input.project, session, openingIn(context));
    }),
    sync: changing
        .output(z.string())
        .meta({ description: "Print what happened in the main chat since this side chat knew of it" })
        .input(Project)
        .handler(({ input, context }) => syncSide(input.project, sessionOf(context, NOT_HERE), context.wiring)),
    hand: changing
        .output(z.string())
        .meta({ description: "Hand what this side chat planned to the main chat, whose agent names it to the user" })
        .input(Project.extend({ what: z.array(z.string().trim().min(1)).min(1).describe('Each thing in one line, such as "TASK-12 Export the dates"') }))
        .handler(({ input, context }) => handOver(input.project, sessionOf(context, NOT_HERE), input.what, context.wiring, new Date())),
    build: changing
        .output(z.string())
        .meta({ description: "Open a second agent that builds a task in a work folder and on a branch of its own. Only on the user's word" })
        .input(Project.extend({ task: z.string().trim().min(1).describe("The task, such as TASK-12") }))
        .handler(({ input, context }) => openBuilder(input.project, sessionOf(context, NOT_HERE), input.task, openingIn(context))),
    end: changing
        .output(z.string())
        .meta({ description: "Make this side chat an ordinary chat that may change files. Only on the user's word" })
        .input(Project)
        .handler(({ input, context }) => endSide(input.project, sessionOf(context, NOT_HERE), context.wiring)),
};
