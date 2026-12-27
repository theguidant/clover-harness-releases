export type LocalizedString = import('../runtime.js').LocalizedString;
export type Question_NoteInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Question_NoteInputs */
/**
* | output |
* | --- |
* | "Note (optional)" |
*
* @param {Question_NoteInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const question_note: ((inputs?: Question_NoteInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Question_NoteInputs, {
    locale?: "en";
}, {}>;
