import { m } from "../../paraglide/messages.js";
import { change } from "./change.js";
import { useDashboard, useProject } from "./dashboard.svelte.js";
/**
 * One answer of the owner to something that waits for them. Once it is saved the records are read again, and what it
 * answered leaves the screen. Until then nothing can be sent twice.
 */
export class Answering {
    /** The answer that was given. Nothing again when it could not be saved. */
    given = $state();
    #dashboard = useDashboard();
    #scope = useProject();
    async give(answer, send, words) {
        const { project } = this.#scope;
        this.given = answer;
        const saved = await change(() => send(this.#dashboard.harness, project.dir), { refused: m.owner_proposal_failed(), unanswered: m.owner_proposal_failed_retry(), ...words });
        if (saved) {
            project.reread(["work", "checks"]);
        }
        else {
            this.given = undefined;
        }
    }
}
