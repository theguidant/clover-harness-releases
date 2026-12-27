import { m } from "../../paraglide/messages.js";
import { change } from "./change.js";
import { useDashboard, useProject } from "./dashboard.svelte.js";
const WORDS = {
    send: () => ({ done: m.owner_session_sent(), refused: m.owner_session_send_failed(), unanswered: m.owner_session_send_failed_retry() }),
    interrupt: () => ({ done: m.owner_session_paused(), refused: m.owner_session_pause_failed(), unanswered: m.owner_session_pause_failed_retry() }),
    stop: () => ({ done: m.owner_session_stopped(), refused: m.owner_session_stop_failed(), unanswered: m.owner_session_stop_failed_retry() }),
    show: () => ({ done: m.owner_session_shown(), refused: m.owner_session_show_failed(), unanswered: m.owner_session_show_failed_retry() }),
    side: () => ({ done: m.owner_side_opened(), refused: m.owner_side_failed(), unanswered: m.owner_side_failed_retry() }),
};
/** Acts on the chats of the project in scope through the program each runs in, and tells the person how it went. */
export class SessionActions {
    busy = $state(false);
    #dashboard = useDashboard();
    #scope = useProject();
    /** Gives whether it was done. */
    async act(session, action, text) {
        const { sessions, side } = this.#dashboard.harness;
        const project = this.#scope.project.dir;
        this.busy = true;
        const done = await change(() => (action === "side" ? side.open({ project, session }) : sessions.act({ project, session, action, text })), WORDS[action]());
        this.busy = false;
        return done;
    }
}
