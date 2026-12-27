export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Let_Go_Reason_GivenInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Let_Go_Reason_GivenInputs */
/**
* | output |
* | --- |
* | "The agent gave a reason and was let through. The reason is in its reply." |
*
* @param {Words_Let_Go_Reason_GivenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_let_go_reason_given: ((inputs?: Words_Let_Go_Reason_GivenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Let_Go_Reason_GivenInputs, {
    locale?: "en";
}, {}>;
