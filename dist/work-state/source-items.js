import { COVERS_FORM, DROPPED_ITEM_FORM, sourceItems } from "./end-report.js";
/**
 * Why a task may not be started or marked Done yet (TASK-135): an item of the spec, scratch or mockup it lists is covered
 * by no acceptance criterion and was not dropped with a reason. The comments the run adds count. Nothing when every item
 * is covered or dropped, and for a task that lists no items.
 */
export function uncoveredRefusal(task, comments, comment) {
    const open = sourceItems(task, comments).filter(({ criteria, dropped }) => criteria.length === 0 && dropped === undefined);
    if (open.length === 0) {
        return undefined;
    }
    return [
        `These items of the source of ${task.id} are covered by no acceptance criterion:`,
        ...open.map(({ number, text }) => `- Item ${number}: ${text}`),
        `Give each a criterion that ends with the items it covers, such as ${COVERS_FORM}, or say why it is left out with \`${comment(DROPPED_ITEM_FORM)}\`. Then run the command again.`,
    ].join("\n");
}
