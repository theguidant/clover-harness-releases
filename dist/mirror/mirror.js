import { withoutEndReport } from "../work-state/end-report.js";
/** The last line of every issue's body: where the task is kept, and that edits made on the issue do not last (decision-150). */
function copiedFrom(tool, task) {
    return `Copied from ${tool} task ${task}. Edits here are overwritten.`;
}
/**
 * What a number is looked for in, by the part of the text it stands in: code, a link and an address, each kept as written,
 * then a number such as "doc-12", or "task-6.5" for a subtask, that is no part of a longer word, number or file's path.
 */
const NUMBERS = /```[\s\S]*?```|`[^`\n]*`|\[[^\]\n]*\]\([^)\n]*\)|https?:\/\/\S+|(?<![\w/.-])([a-z]+-\d+(?:\.\d+)*)(?![\w-]|\.\d)/gi;
/** The text with each number of a document, a decision or a task made a link to its address. A number with none stays as written. */
export function linked(text, addresses) {
    return text.replace(NUMBERS, (found, number) => {
        const address = number === undefined ? undefined : addresses.get(number.toLowerCase());
        return address === undefined ? found : `[${found}](<${address}>)`;
    });
}
/** A part of an issue's body under its heading. Nothing when the part is empty. */
function under(heading, text) {
    return text === "" ? [] : [`## ${heading}\n\n${text}`];
}
/**
 * The issue a task wants, at a level that sends something. At full it holds the description, the criteria and the final
 * summary, with the documents, decisions and tasks they name linked by `addresses`, from a number in small letters to its address.
 */
export function issueOf(task, level, tool, addresses) {
    const description = task.description.trim();
    const criteria = task.criteria.map((criterion) => `- [${criterion.checked ? "x" : " "}] ${criterion.text}`).join("\n");
    const text = level === "full"
        ? [...(description === "" ? [] : [description]), ...under("Acceptance criteria", criteria), ...under("Final summary", withoutEndReport(task.finalSummary))]
        : [];
    return {
        title: `${task.id} ${task.title}`,
        body: [...text.map((part) => linked(part, addresses)), "---", copiedFrom(tool, task.id)].join("\n\n"),
        labels: task.labels,
        milestone: task.milestone,
        closed: task.done,
    };
}
/** Whether an issue already is as the text says. */
function sameAs(issue, text) {
    const labels = (list) => [...list].sort().join("\n");
    return (issue.title === text.title &&
        issue.body.trim() === text.body.trim() &&
        issue.closed === text.closed &&
        issue.milestone === text.milestone &&
        labels(issue.labels) === labels(text.labels));
}
/** The issue of each task: the one whose title starts with the task's number. When several do, it is the one with the lowest number. */
export function issuesByTask(issues, taskOf) {
    const byTask = new Map();
    for (const issue of [...issues].sort((a, b) => a.number - b.number)) {
        const task = taskOf(issue.title);
        if (task !== undefined && !byTask.has(task)) {
            byTask.set(task, issue);
        }
    }
    return byTask;
}
/** What to create and what to write again, for the issues the tasks want against those they have on the host. */
export function mirrorPlan(wanted, byTask) {
    const plan = { create: [], update: [], unchanged: 0 };
    for (const [task, text] of wanted) {
        const issue = byTask.get(task);
        if (issue === undefined) {
            plan.create.push({ task, text });
        }
        else if (sameAs(issue, text)) {
            plan.unchanged += 1;
        }
        else {
            plan.update.push({ task, issue, text });
        }
    }
    return plan;
}
