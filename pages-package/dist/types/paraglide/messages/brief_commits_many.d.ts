export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_Commits_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Brief_Commits_ManyInputs */
/**
* | output |
* | --- |
* | "{count} commits" |
*
* @param {Brief_Commits_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_commits_many: ((inputs: Brief_Commits_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Commits_ManyInputs, {
    locale?: "en";
}, {}>;
