import { z } from "zod";
import { agentIn } from "../agents/agent.js";
import { Ending, MarkedBy, StepMove, StepNumber, WaitsOn } from "../contracts/work-line.js";
import { workDetails } from "../monitor/details.js";
import { messageOf } from "../errors.js";
import { dismiss } from "../monitor/dismiss.js";
import { monitored } from "../monitor/monitor.js";
import { News, newsOf, sendNotices } from "../monitor/notices.js";
import { noticesOn, turnNotices } from "../monitor/notice-setting.js";
import { Monitored, NotificationSetting, WorkDetails } from "../monitor/shown.js";
import { addStep, countWork, endWork, moveStep, startWork, waitFor } from "../monitor/reports.js";
import { changing, Project, reading } from "./context.js";
const Work = Project.extend({ id: z.string().min(1).describe("The work's id, such as w-1a2b3c4d") });
const words = z.string().trim().min(1);
const by = MarkedBy.default("agent").describe("Who says so: user when the user marked it themselves, as the dashboard does");
/** Sends the notifications a report gives rise to. The report is noted either way, so a refused one only adds its words. */
function told(noted, projectDir, { harness, wiring }) {
    try {
        sendNotices(projectDir, harness.sharedDir, wiring);
        return noted;
    }
    catch (error) {
        return `${noted}\n${messageOf(error)}`;
    }
}
/** The task monitor: what every agent of the project, its sub-agents and its commands are doing (decision-157). */
export const progressOperations = {
    list: reading
        .output(z.array(Monitored))
        .meta({ description: "The work of every agent, sub-agent and background command in the project, finished work included, with its state, its steps and how much is done" })
        .input(Project)
        .handler(({ input, context: { wiring } }) => monitored(input.project, wiring, Date.now())),
    show: reading
        .output(WorkDetails)
        .meta({ description: "All there is to see of one piece of work or one agent: what was asked, the end of its output, its latest steps, and what happened when" })
        .input(Project.extend({ id: z.string().min(1).describe("The id of the work, or of the agent's session, as the list gives it") }))
        .handler(({ input, context: { wiring } }) => workDetails(input.project, input.id, wiring)),
    start: changing
        .output(z.string())
        .meta({ description: "Note a new piece of work with its steps. Prints the id that later reports name" })
        .input(Project.extend({
        title: words.describe("What the work is, in a few words"),
        task: words.optional().describe("The task in the backlog it belongs to, such as TASK-12"),
        steps: z.array(words).optional().describe("Its steps, in order"),
        apart: z.boolean().optional().describe("Whether it is work of its own. Without it, it is a part of the step that is on, when there is one"),
    }))
        .handler(({ input, context: { wiring, env } }) => startWork(input.project, agentIn(wiring.agents, env)?.session ?? null, input)),
    add: changing
        .output(z.string())
        .meta({ description: "Add a step to a piece of work, at the end or within another step" })
        .input(Work.extend({ title: words.describe("The step, in a few words"), within: StepNumber.optional().describe("The step it is a part of, such as 2") }))
        .handler(({ input }) => addStep(input.project, input.id, input.title, input.within)),
    step: changing
        .output(z.string())
        .meta({ description: "Mark a step as done, running, failed or cancelled. After a step is done, the next one runs" })
        .input(Work.extend({ step: StepNumber.describe("The step's number, such as 2 or 2.1"), as: StepMove.default("done").describe("What the step is now"), by }))
        .handler(({ input }) => moveStep(input.project, input.id, input.step, input.as, input.by)),
    count: changing
        .output(z.string())
        .meta({ description: "Note how much a piece of work, or one step of it, has handled" })
        .input(Work.extend({
        done: z.number().nonnegative().describe("How much is done"),
        total: z.number().positive().optional().describe("How much there is in all"),
        unit: words.optional().describe("What is counted, such as files"),
        step: StepNumber.optional().describe("The step that counts, such as 2"),
    }))
        .handler(({ input }) => countWork(input.project, input.id, input)),
    wait: changing
        .output(z.string())
        .meta({ description: "Note what a piece of work waits for. The next report on it says it goes on" })
        .input(Work.extend({ what: words.describe("What it waits for, such as the question to the user"), on: WaitsOn.default("user").describe("Who it waits on") }))
        .handler(({ input, context }) => told(waitFor(input.project, input.id, input.what, input.on), input.project, context)),
    finish: changing
        .output(z.string())
        .meta({ description: "Note that a piece of work is over. It stays on the monitor" })
        .input(Work.extend({ as: Ending.default("done").describe("How it ended"), note: words.optional().describe("What came of it, in one sentence"), by }))
        .handler(({ input, context }) => told(endWork(input.project, input.id, input.as, input.note, input.by), input.project, context)),
    dismiss: changing
        .output(z.string())
        .meta({ description: "Take work off the monitor, or bring it back. Only work an agent named can go while it is open. Nothing is deleted. Only when the user asks for it" })
        .input(Project.extend({
        ids: z.array(z.string().min(1)).min(1).describe("The ids of the work, or of the agents' sessions"),
        undo: z.boolean().default(false).describe("Bring it back"),
    }))
        .handler(({ input, context: { wiring } }) => dismiss(input.project, input.ids, input.undo, wiring, Date.now())),
};
/** The notifications of the task monitor. Whether they are on is the person's own setting, the same in every project. */
export const notificationOperations = {
    show: reading
        .output(NotificationSetting)
        .meta({ description: "Whether this machine shows a notification when work waits for the user, fails or stalls" })
        .handler(({ context: { harness, wiring } }) => ({ available: wiring.notifier.available, on: noticesOn(harness.sharedDir) })),
    set: changing
        .output(z.string())
        .meta({ description: "Turn the notifications on or off for every project on this machine. Only when the user asks for it" })
        .input(z.object({ on: z.boolean().describe("Whether they are on") }))
        .handler(({ input: { on }, context: { harness } }) => {
        turnNotices(harness.sharedDir, on);
        return `Notifications are ${on ? "on" : "off"} for every project on this machine.`;
    }),
    test: changing
        .output(z.string())
        .meta({ description: "Show one notification, to see that the system lets them through" })
        .handler(({ context: { wiring } }) => {
        if (!wiring.notifier.available) {
            throw new Error("Notifications are shown on macOS only.");
        }
        wiring.notifier.send({ title: "Test notification", subtitle: "Clover Harness", text: "Notifications work on this machine." });
        return "Sent a test notification. If none appears, allow notifications for Script Editor in System Settings.";
    }),
    news: reading
        .output(z.array(News))
        .meta({
        description: "What a notification tells of in the project now: work that waits for the user, failed or stalled lately. For an app that sends its own, with these turned off; the key says when it is the same news",
    })
        .input(Project)
        .handler(({ input, context: { wiring } }) => newsOf(input.project, wiring, Date.now())),
    send: changing
        .output(z.string())
        .meta({ description: "Show a notification for each piece of work in the project that waits for the user, failed or stalled since the last time" })
        .input(Project)
        .handler(({ input, context: { harness, wiring } }) => {
        const sent = sendNotices(input.project, harness.sharedDir, wiring);
        return `${String(sent)} ${sent === 1 ? "notification" : "notifications"} sent.`;
    }),
};
