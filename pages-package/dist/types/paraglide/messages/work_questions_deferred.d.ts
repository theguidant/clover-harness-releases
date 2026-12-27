export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_Questions_DeferredInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Work_Questions_DeferredInputs */
/**
* | output |
* | --- |
* | "Deferred" |
*
* @param {Work_Questions_DeferredInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_questions_deferred: ((inputs?: Work_Questions_DeferredInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_Questions_DeferredInputs, {
    locale?: "en";
}, {}>;
