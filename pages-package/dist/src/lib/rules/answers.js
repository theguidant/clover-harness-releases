/** The answers typed as text, in one line. */
const TYPED = ["count", "names", "commands", "repository"];
/** An answer as it is edited: typed answers as text, the rest as they are. */
export function editing({ answer, current }) {
    if (Array.isArray(current)) {
        return TYPED.includes(answer) ? current.join(", ") : current;
    }
    return typeof current === "number" ? String(current) : current;
}
/** An edited answer as setup takes it. A list typed on one line is separated by commas, as at setup's own prompt. */
export function answerOf({ answer }, value) {
    if (answer === "count") {
        return Number(value);
    }
    if (TYPED.includes(answer) && typeof value === "string") {
        return value
            .split(",")
            .map((part) => part.trim())
            .filter((part) => part !== "");
    }
    return value;
}
/** Whether a question leaves something to choose: not when each of its choices is always on. */
export const isOpen = (question) => !("always" in question) || question.choices.some(({ value }) => !question.always.includes(value));
