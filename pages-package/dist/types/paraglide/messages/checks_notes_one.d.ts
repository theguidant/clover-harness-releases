export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Notes_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Notes_OneInputs */
/**
* | output |
* | --- |
* | "1 note" |
*
* @param {Checks_Notes_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_notes_one: ((inputs?: Checks_Notes_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Notes_OneInputs, {
    locale?: "en";
}, {}>;
