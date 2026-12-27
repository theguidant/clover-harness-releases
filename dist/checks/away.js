import * as z from "zod";
import { actAway, finishAway, NO_PUSH, NO_QUESTIONS, userWrote } from "../away/away.js";
import { Name } from "../contracts/name.js";
import { readAway } from "../state/away.js";
import { allowed, defineCheck } from "./check.js";
const refused = (message, rule) => ({ answer: { kind: "block", message }, rules: [rule], facts: {} });
const told = (text, rule) => ({ answer: { kind: "add-text", text }, rules: [rule], facts: {} });
/**
 * Keeps an agent at work while its user is away (decision-162): it is sent on when it tries to finish with work left,
 * and refused a question box and a push the user did not allow. Does nothing in a session whose user is there.
 */
export const away = defineCheck({
    name: "away",
    readsFiles: false,
    everyTry: true,
    onlyAt: ["each-prompt", "before-action", "on-finish", "at-push"],
    /** The skill that says how to work while the user is away. */
    options: z.strictObject({ skill: Name }),
    files: () => [],
    skills: ({ skill }) => [skill],
    work(event, _options, { wiring: { workState } }) {
        const session = event.moment === "at-push" ? event.madeBy?.session : event.session;
        const now = Date.now();
        const known = session === undefined ? undefined : readAway(event.projectDir, session);
        if (session === undefined || known === undefined) {
            return allowed();
        }
        switch (event.moment) {
            case "at-push":
                return known.push ? allowed() : refused(NO_PUSH, "push");
            case "each-prompt":
                return event.sentByPerson ? told(userWrote(known), "user-wrote") : allowed();
            case "before-action": {
                if (event.action.kind === "ask-user") {
                    return refused(NO_QUESTIONS, "question");
                }
                const text = actAway(event.projectDir, session, known, now);
                return text === undefined ? allowed() : told(text, "time-up");
            }
            case "on-finish": {
                const finish = finishAway(workState, event.projectDir, session, now);
                if (finish === undefined) {
                    return allowed();
                }
                return finish.stop ? { answer: { kind: "allow", ...(finish.forUser === undefined ? {} : { forUser: finish.forUser }) }, rules: [], facts: {} } : refused(finish.text, "work-left");
            }
        }
    },
});
