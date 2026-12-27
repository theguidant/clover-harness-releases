import { isAbsolute } from "node:path";
import { z } from "zod";
import { actionsOf, HostAction } from "../hosts/host.js";
import { actOn, SessionView, sessionViews, transcriptOf } from "../hosts/session-actions.js";
import { START_SCRIPT } from "../invocation/start-script.js";
import { versionOf } from "../lock/lock.js";
import { addProject, KnownProject, knownProjects } from "../projects/projects.js";
import { TranscriptStep } from "../contracts/transcript-step.js";
import { NewestRelease } from "../printed.js";
import { newestRelease } from "../release/newest.js";
import { updateEveryProject, updateProject } from "../release/update.js";
import { runProgram } from "../tools/run.js";
import { changing, Project, reading } from "./context.js";
/** The actions a session host can take on a running session. */
export const HOST_ACTIONS = HostAction.options;
const Session = Project.extend({ session: z.string().min(1).describe("The session's id") });
/** A project on the machine's list, with the harness version it is set up with. None when its lock cannot be read. */
const ListedProject = KnownProject.extend({ version: z.string().nullable() });
export const projectOperations = {
    list: reading
        .output(z.array(ListedProject))
        .meta({ description: "Every project set up on this machine, with whether its folder is still there and the harness version it is set up with" })
        .handler(({ context: { harness } }) => knownProjects(harness.sharedDir).map((project) => ({ ...project, version: versionOf(project.dir) ?? null }))),
    add: changing
        .output(z.string())
        .meta({ description: "Add a project set up by an older harness to the machine's list" })
        .input(z.object({ folder: z.string().refine(isAbsolute, "The folder must be an absolute path.").describe("The project folder, as an absolute path") }))
        .handler(({ input, context: { harness } }) => addProject(harness.sharedDir, input.folder, START_SCRIPT, new Date())),
    update: changing
        .output(z.string())
        .meta({ description: "Put the newest release of the harness in a project, which keeps its settings" })
        .input(Project)
        .handler(({ input, context: { harness } }) => updateProject(input.project, harness.releases)),
    updateEvery: changing
        .output(z.array(z.object({ project: z.string(), outcome: z.enum(["updated", "skipped", "failed"]), text: z.string() })))
        .meta({ description: "Run this version's setup in every project on the machine's list, each keeping its settings, and say what came of each" })
        .handler(({ context: { harness } }) => updateEveryProject(harness)),
};
export const hostOperations = {
    list: reading
        .output(z.array(z.object({ id: z.string(), label: z.string(), actions: z.array(HostAction) })))
        .meta({ description: "The programs a session can run in that the harness can reach, such as tmux or Orca, with what each can do" })
        .handler(({ context: { wiring } }) => wiring.hosts.map((host) => ({ id: host.id, label: host.label, actions: actionsOf(host) }))),
};
export const sessionOperations = {
    list: reading
        .output(z.array(SessionView))
        .meta({ description: "The agent sessions noted in this project, with what their host can do to them" })
        .input(Project)
        .handler(({ input, context: { wiring, env } }) => sessionViews(input.project, wiring, { run: runProgram, env, now: new Date() })),
    transcript: reading
        .output(z.array(TranscriptStep))
        .meta({ description: "The session's messages, replies and tool calls from its agent's own transcript" })
        .input(Session)
        .handler(({ input, context: { wiring } }) => transcriptOf(input.project, input.session, wiring)),
    act: changing
        .output(z.string())
        .meta({ description: "Act on a running session through the program it runs in, such as tmux or Orca" })
        .input(Session.extend({
        action: z.enum(HOST_ACTIONS).describe("What to do to the session"),
        text: z.string().min(1).optional().describe("The text to send, for the action send only"),
    }).refine(({ action, text }) => (action === "send") === (text !== undefined), "Text goes with the action send, and with no other."))
        .handler(({ input, context: { wiring, env } }) => actOn(input.project, input.session, input.action, input.text, wiring, { run: runProgram, env, platform: process.platform })),
};
export const releaseOperations = {
    newest: reading
        .output(NewestRelease)
        .meta({ description: "The newest released version of the harness, or why it could not be looked up" })
        .handler(({ context: { harness } }) => newestRelease(harness.releases)),
};
