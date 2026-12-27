import { newAnswers, openQuestions } from "../work-state/questions.js";
import { newTaskAnswers, openTaskQuestions } from "../work-state/task-questions.js";
import { allowed, defineCheck } from "./check.js";
import { ONE_RULES_FILE } from "./rule-text.js";
/** A text that may have several lines, as one line of a list. */
function oneLine(text) {
    return text.replace(/\s+/g, " ");
}
/** What the agent is told of the user's answers that no agent has picked up. Nothing when there are none. */
function answerLines({ wiring }, projectDir) {
    const { workState, versionControl } = wiring;
    const answers = [...newAnswers(workState, versionControl, projectDir), ...newTaskAnswers(workState, versionControl, projectDir)];
    return answers.length === 0
        ? []
        : [
            "Answered by the user and not picked up yet. Act on each answer or make a task for it, and commit its decision or its task with that work:",
            ...answers.map(({ id, question, answer }) => `- ${id} - ${oneLine(question)}: ${oneLine(answer)}`),
        ];
}
/** What the agent is told of the questions that wait for the user, those put off left out. Nothing when there are none. */
function questionLines({ wiring }, projectDir) {
    const { workState } = wiring;
    const waiting = [...openQuestions(workState, projectDir).filter(({ deferred }) => !deferred), ...openTaskQuestions(workState, projectDir)];
    return waiting.length === 0 ? [] : ["Questions waiting for the user's answer:", ...waiting.map(({ id, question }) => `- ${id} - ${oneLine(question)}`)];
}
/**
 * Keeps the questions that wait for the user, in the work state: the rules for recording one, and at the start of a session
 * which are open. There and at each message it tells the agent of the answers no agent has picked up (decisions 152 and 179).
 */
export const questions = defineCheck({
    name: "questions",
    readsFiles: false,
    onlyAt: ["session-start", "each-prompt"],
    ...ONE_RULES_FILE,
    work({ moment, projectDir }, _options, context) {
        const lines = [...answerLines(context, projectDir), ...(moment === "session-start" ? questionLines(context, projectDir) : [])];
        return lines.length === 0 ? allowed() : { answer: { kind: "add-text", text: lines.join("\n") }, rules: [], facts: {} };
    },
});
