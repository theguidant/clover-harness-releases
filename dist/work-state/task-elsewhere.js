import { basename, resolve } from "node:path";
import { START_SCRIPT } from "../invocation/start-script.js";
import { TOOL_COMMAND } from "../invocation/invocation.js";
import { saidBy } from "../tools/run.js";
import { knownProjects } from "../projects/projects.js";
/** Making a task with the other project's own harness fetches no release, so it is quick. Far past this, it is stuck. */
const ADD_TIME_MS = 60_000;
/** The label that names the project a task came from, so its list shows it (TASK-100). */
const fromLabel = (projectDir) => `from:${basename(resolve(projectDir))}`;
/**
 * Adds a task to another project on this machine, with that project's own harness in its own folder, so the task is made by
 * the version that project runs and its own rules (decision-182). Gives what that harness printed. In place of joining
 * projects in a Backlog.md workspace, which mixes the other project's tasks into this one's lists (TASK-100).
 */
export function addTaskElsewhere({ sharedDir, projectDir }, { to, title, description }, workState, run, env) {
    const present = knownProjects(sharedDir).filter((project) => project.present);
    const found = present.filter(({ name, dir }) => name === to || dir === resolve(to));
    const [target, ...others] = found;
    if (target === undefined) {
        const names = present.map(({ name }) => name).join(", ");
        throw new Error(`No project on this machine is named ${to}. ${names === "" ? "None is set up." : `The projects: ${names}.`}`);
    }
    if (others.length > 0) {
        throw new Error(`Several projects are named ${to}: ${found.map(({ dir }) => dir).join(", ")}. Give its folder in place of its name.`);
    }
    if (target.dir === resolve(projectDir)) {
        throw new Error(`${to} is this project. Add the task with ${workState.label} here.`);
    }
    const args = [START_SCRIPT, TOOL_COMMAND, workState.tool, ...workState.createTaskArgs(title, description, [fromLabel(projectDir)])];
    const ran = run("sh", args, env, ADD_TIME_MS, target.dir, "");
    if (ran.status !== 0) {
        throw new Error(`The task could not be added to ${target.name}. ${saidBy("its harness", ran)}`);
    }
    return `In ${target.name}: ${ran.stdout.trim()}`;
}
