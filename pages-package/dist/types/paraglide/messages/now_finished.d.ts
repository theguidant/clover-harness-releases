export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_FinishedInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Now_FinishedInputs */
/**
* | output |
* | --- |
* | "Finished work ({count})" |
*
* @param {Now_FinishedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_finished: ((inputs: Now_FinishedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_FinishedInputs, {
    locale?: "en";
}, {}>;
