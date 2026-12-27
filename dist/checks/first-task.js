import * as z from "zod";
import { Name } from "../contracts/name.js";
import { languagesOf } from "../explain/languages.js";
import { taskMade } from "../work-state/made-task.js";
import { NewTask } from "../work-state/work-state.js";
import { allowed, defineCheck } from "./check.js";
import { hadWork } from "../setup-mode/setup-commit.js";
/**
 * Gives a project that had files before the harness a task for what it lacks, such as its old plans in the work state
 * (decision-154) or a log in its application (decision-173): setup makes the task once, and each new session is pointed
 * to it and its skill until it is done. Finding and judging is for the agent, which has the skill for it.
 */
export const firstTask = defineCheck({
    name: "first-task",
    readsFiles: false,
    onlyAt: ["session-start"],
    options: z.strictObject({
        /** The skill that says how the task is done. */
        skill: Name,
        task: NewTask,
        /** What the task is for, as setup says it, such as "the plans from before the harness". */
        purpose: z.string().min(1),
        /** Whether the task is only for a project that holds code. */
        onlyWithCode: z.boolean(),
    }),
    files: () => [],
    skills: ({ skill }) => [skill],
    needs: ({ task, purpose, onlyWithCode }, { harness, wiring }) => {
        const made = taskMade(wiring.workState, wiring.toolSource(harness.sharedDir), task, {
            why: "The project had files before the harness",
            purpose,
        });
        const fits = (projectDir) => !onlyWithCode || languagesOf(wiring.versionControl, projectDir, harness.catalogDir).length > 0;
        return [(projectDir) => (hadWork(wiring.versionControl, projectDir) && fits(projectDir) ? made(projectDir) : undefined)];
    },
    work(event, { skill, task }, { wiring: { workState } }) {
        const open = workState.tasks(event.projectDir).find(({ title, status }) => title === task.title && !workState.done(status));
        if (open === undefined) {
            return allowed();
        }
        const text = `A task from the setup of the harness is still open in ${workState.label}: ${open.id} - ${open.title}. Tell the user, and offer to start with it. To do it, load the skill "${skill}" and follow it.`;
        return { answer: { kind: "add-text", text }, rules: [], facts: {} };
    },
});
