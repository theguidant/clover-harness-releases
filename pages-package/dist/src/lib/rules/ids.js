/** A Backlog.md id inside text: a task, a decision or a document. */
const BACKLOG_ID = /\b(TASK-\d+(?:\.\d+)*|decision-\d+|doc-\d+)\b/g;
/** What an id opens in the side panel. Nothing for a task or decision this project doesn't have. */
function targetOf(id, { tasks, decisions }) {
    if (id.startsWith("TASK-")) {
        return tasks.some((task) => task.id === id) ? { kind: "task", id } : undefined;
    }
    if (id.startsWith("decision-")) {
        return decisions.some((decision) => decision.id === id) ? { kind: "decision", id } : undefined;
    }
    return { kind: "doc", id };
}
/** Text cut at each task, decision and document id in it, each with what it opens. */
export const partsWithIds = (text, data) => 
// split with a capturing group keeps each id at the odd places.
text.split(BACKLOG_ID).map((part, index) => ({ part, target: index % 2 === 1 ? targetOf(part, data) : undefined }));
