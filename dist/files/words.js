/** A count with its noun: "1 problem", "2 problems". */
export function counted(count, noun) {
    return `${String(count)} ${noun}${count === 1 ? "" : "s"}`;
}
/** True for a text with words in it, so at least one letter: what the harness takes as a reason. */
export function inWords(text) {
    return /\p{L}/u.test(text);
}
