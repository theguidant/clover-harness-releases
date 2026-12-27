export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Resume_CopiedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Resume_CopiedInputs */
/**
* | output |
* | --- |
* | "Resume command copied." |
*
* @param {Agent_Resume_CopiedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_resume_copied: ((inputs?: Agent_Resume_CopiedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Resume_CopiedInputs, {
    locale?: "en";
}, {}>;
