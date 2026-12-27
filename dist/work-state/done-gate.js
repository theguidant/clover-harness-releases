import { finishTaskAsTyped } from "../invocation/start-script.js";
import { OPEN_CRITERION_FORM, isOf, openCriterionReasons } from "./end-report.js";
import { isUserTask } from "./user-tasks.js";
/** What a task lacks for each part, in the refusal's words. */
const LACKS = {
    summary: "a final summary: what changed, why, how it was checked and what is left",
    references: "something that points to its result: no commit's message starts with its number, and no reference was added since it was started, such as a file it changed",
    record: "a linked record, which a research or investigation task needs",
};
/** The acceptance criteria that are not met, with their numbers, and that no comment says the reason of. What the run ticks and writes counts. */
function unexplained(task, { ticks, comments }) {
    const reasons = openCriterionReasons([...task.comments.map(({ text }) => text), ...comments]);
    return task.criteria.flatMap(({ text, checked }, index) => {
        const number = index + 1;
        return checked || ticks.includes(number) || reasons.has(String(number)) ? [] : [`- ${String(number)}: ${text}`];
    });
}
/**
 * Why a task may not be marked Done yet (decision-78): it has no final summary, nothing points to its result, it is a
 * research or investigation task with no linked record, or a criterion is neither ticked nor explained. What the run gives
 * counts. Nothing when it may be marked Done.
 * A task of the user needs none of these, only the user's word, which its own command keeps (decision-168).
 * Decision-77's list of current documents of the task's area is not asked: a document of the work state carries no area.
 */
export function closingRefusal(versionControl, projectDir, task, closing, options) {
    if (isUserTask(task)) {
        return `The task ${task.id} is the user's. When they say it is done, run ${finishTaskAsTyped(task.id)}.`;
    }
    const has = (part) => task.has[part] || closing.gives[part];
    const committed = () => versionControl.commits(projectDir).some((commit) => isOf(task, commit));
    const lacking = [
        ...(has("summary") ? [] : ["summary"]),
        ...(has("references") || committed() ? [] : ["references"]),
        ...(!task.research || has("record") ? [] : ["record"]),
    ];
    const open = unexplained(task, closing);
    const refusals = [
        ...(lacking.length === 0 ? [] : [["It has no:", ...lacking.map((part) => `- ${LACKS[part]}. Give it with \`${options[part]}\`.`)]]),
        ...(open.length === 0
            ? []
            : [
                [
                    "These acceptance criteria are not ticked:",
                    ...open,
                    `Tick each one that is met with \`${options.tick}\`. For one that stays open, say why with \`${options.comment(OPEN_CRITERION_FORM)}\`, and add \`${options.openCriteria}\`.`,
                ],
            ]),
    ];
    if (refusals.length === 0) {
        return undefined;
    }
    return `The task ${task.id} cannot be marked Done yet. ${[...refusals.flat(), "Run the command again with what it lacks."].join("\n")}`;
}
