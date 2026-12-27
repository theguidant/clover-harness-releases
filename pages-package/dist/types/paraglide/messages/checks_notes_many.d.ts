export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Notes_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Checks_Notes_ManyInputs */
/**
* | output |
* | --- |
* | "{count} notes" |
*
* @param {Checks_Notes_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_notes_many: ((inputs: Checks_Notes_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Notes_ManyInputs, {
    locale?: "en";
}, {}>;
