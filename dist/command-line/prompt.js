import { listOf, NONE, questionLines, shownAnswer } from "../questions/questions.js";
/** How each kind of question is answered. */
const HOW = {
    choices: "Separate several with commas.",
    one: "Pick one.",
    switches: `All are on. Type the ones to turn off, separated by commas, or ${NONE}.`,
};
/** Asks one setup question in a terminal. Enter alone keeps the current answer. */
export async function askInTerminal(question, current, readLine) {
    const typed = await readLine(`${questionLines(question).join("\n")}\n${HOW[question.answer]} Enter keeps: ${shownAnswer(current)}\n> `);
    if (typed.trim() === "") {
        return current;
    }
    if (question.answer === "switches" && typed.trim() === NONE) {
        return [];
    }
    return question.answer === "one" ? typed.trim() : listOf(typed);
}
