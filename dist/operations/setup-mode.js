import { z } from "zod";
import { runContext } from "../hooks/run-item.js";
import { requireLock } from "../lock/lock.js";
import { endWhenReady, turnOn, whatIsLeft } from "../setup-mode/setup-mode.js";
import { standingText } from "../setup-mode/told.js";
import { changing, Project, reading } from "./context.js";
/** Where the setup mode stands, with each thing that is left. */
const SetupModeState = z.object({
    /** Since when it is on; nothing when it is off. */
    since: z.iso.datetime().optional(),
    /** Why the user turned it on again. */
    reason: z.string().optional(),
    left: z.array(z.object({ name: z.string(), text: z.string() })),
});
function contextFor(project, context) {
    return runContext(context, requireLock(project));
}
/** The setup mode: a project with work from before the harness is brought in line while its checks only warn (decision-164). */
export const setupModeOperations = {
    show: reading
        .output(SetupModeState)
        .meta({ description: "Whether the project is in its setup mode, and what is left before it ends" })
        .input(Project)
        .handler(({ input: { project }, context }) => {
        const { setupMode } = requireLock(project);
        return setupMode === undefined ? { left: [] } : { ...setupMode, left: whatIsLeft(project, contextFor(project, context)) };
    }),
    check: changing
        .output(z.string())
        .meta({ description: "Look at what is left of the setup mode, and end it when nothing is" })
        .input(Project)
        .handler(({ input: { project }, context }) => standingText(endWhenReady(project, contextFor(project, context)))),
    on: changing
        .output(z.string())
        .meta({ description: "Turn the setup mode on again, with the reason. For the user only" })
        .input(Project.extend({ reason: z.string().trim().min(1).describe("Why the project needs the setup mode again") }))
        .handler(({ input: { project, reason }, context }) => {
        if (context.caller !== "person") {
            throw new Error("Only the user turns the setup mode on again, in a terminal they type in. An agent gives them the command and waits.");
        }
        turnOn(project, reason, contextFor(project, context), new Date());
        return "The setup mode is on again: most checks warn and do not refuse. Commit .harness/lock.json, which holds your reason.";
    }),
};
