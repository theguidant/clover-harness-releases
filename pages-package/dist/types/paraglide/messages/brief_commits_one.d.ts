export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_Commits_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Brief_Commits_OneInputs */
/**
* | output |
* | --- |
* | "1 commit" |
*
* @param {Brief_Commits_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_commits_one: ((inputs?: Brief_Commits_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Commits_OneInputs, {
    locale?: "en";
}, {}>;
