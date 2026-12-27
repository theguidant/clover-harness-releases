export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Moment_Before_ActionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Moment_Before_ActionInputs */
/**
* | output |
* | --- |
* | "Before tool use" |
*
* @param {Words_Moment_Before_ActionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_moment_before_action: ((inputs?: Words_Moment_Before_ActionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Moment_Before_ActionInputs, {
    locale?: "en";
}, {}>;
