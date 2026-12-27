import { toast } from "svelte-sonner";
import { m } from "../../paraglide/messages.js";
import { changeFailed } from "./change.js";
/** What work can be marked as. */
export const WORK_MARKS = ["done", "failed", "cancelled"];
/** What a step can be marked as. */
export const STEP_MARKS = ["running", ...WORK_MARKS];
/** What the owner can change on the monitor: how work stands, and whether it is shown. */
export class Marking {
    busy = $state(false);
    #dashboard;
    constructor(dashboard) {
        this.#dashboard = dashboard;
    }
    /** Makes a change to work, and reads the work of its projects again. */
    async #run(cards, send, said, failed) {
        this.busy = true;
        try {
            await send();
            said();
        }
        catch (error) {
            changeFailed(error, { refused: failed });
        }
        this.busy = false;
        Map.groupBy(cards, ({ project }) => project).forEach((_, project) => project.reread(["activity"]));
    }
    /** Takes work off the monitor or puts it back, in each project it is in. */
    #setDismissed(cards, undo) {
        const byProject = Map.groupBy(cards, ({ project }) => project.dir);
        return Promise.all([...byProject].map(([project, own]) => this.#dashboard.harness.progress.dismiss({ project, ids: own.map(({ work }) => work.id), undo })));
    }
    /** Takes work off the monitor. It can be undone from its message. */
    dismiss(cards) {
        const said = cards.length === 1 ? m.monitor_dismissed_one() : m.monitor_dismissed_many({ count: cards.length });
        void this.#run(cards, () => this.#setDismissed(cards, false), () => toast.success(said, { action: { label: m.monitor_undo(), onClick: () => this.restore(cards) } }), m.monitor_dismiss_failed());
    }
    restore(cards) {
        void this.#run(cards, () => this.#setDismissed(cards, true), () => toast.success(m.monitor_restored()), m.monitor_restore_failed());
    }
    #mark(card, send) {
        void this.#run([card], send, () => toast.success(m.monitor_marked()), m.monitor_mark_failed());
    }
    markWork(card, as) {
        this.#mark(card, () => this.#dashboard.harness.progress.finish({ project: card.project.dir, id: card.work.id, as, by: "user" }));
    }
    markStep(card, { number }, as) {
        this.#mark(card, () => this.#dashboard.harness.progress.step({ project: card.project.dir, id: card.work.id, step: number, as, by: "user" }));
    }
}
