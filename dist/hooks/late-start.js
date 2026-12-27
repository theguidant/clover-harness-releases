import { RULES_FILE } from "../conditions/rules-file.js";
import { givenStart, noteGivenStart } from "../state/given-start.js";
/** The fingerprint of the harness's rules in the rules file, as setup wrote them. */
function rulesIn(lock) {
    return lock.files.find(({ path }) => path === RULES_FILE)?.sha256;
}
/** What a chat was not given yet at this moment. Nothing at any moment but a message from the user. */
export function lateStart(event, lock) {
    if (event.moment !== "each-prompt") {
        return { text: undefined, start: undefined };
    }
    const { agent, session, projectDir } = event;
    const given = givenStart(projectDir, session);
    const rules = rulesIn(lock);
    if (given === undefined) {
        const text = `This chat was open before the harness was set up or updated here, so it goes on with what a new chat gets at its start. Read ${RULES_FILE} now and follow it.`;
        return { text: rules === undefined ? undefined : text, start: { moment: "session-start", agent, session, projectDir } };
    }
    const changed = rules !== undefined && rules !== given.rules;
    return { text: changed ? `The harness's rules in ${RULES_FILE} changed since this chat read them. Read ${RULES_FILE} again and follow it.` : undefined, start: undefined };
}
/** Notes what a chat was given, once the checks of its start or of its message ran without fault. */
export function noteStart(event, lock, late) {
    if (event.moment === "session-start" || (event.moment === "each-prompt" && (late.text !== undefined || late.start !== undefined))) {
        noteGivenStart(event.projectDir, event.session, rulesIn(lock));
    }
}
