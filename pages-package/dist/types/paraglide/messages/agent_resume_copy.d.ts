export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Resume_CopyInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Resume_CopyInputs */
/**
* | output |
* | --- |
* | "Copy resume command" |
*
* @param {Agent_Resume_CopyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_resume_copy: ((inputs?: Agent_Resume_CopyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Resume_CopyInputs, {
    locale?: "en";
}, {}>;
