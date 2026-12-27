export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Moment_Commit_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Moment_Commit_MessageInputs */
/**
* | output |
* | --- |
* | "Commit message" |
*
* @param {Words_Moment_Commit_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_moment_commit_message: ((inputs?: Words_Moment_Commit_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Moment_Commit_MessageInputs, {
    locale?: "en";
}, {}>;
