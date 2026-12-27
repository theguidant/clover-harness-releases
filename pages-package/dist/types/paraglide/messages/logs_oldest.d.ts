export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_OldestInputs = {
    date: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ date: NonNullable<unknown> }} Logs_OldestInputs */
/**
* | output |
* | --- |
* | "Oldest: {date}" |
*
* @param {Logs_OldestInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_oldest: ((inputs: Logs_OldestInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_OldestInputs, {
    locale?: "en";
}, {}>;
