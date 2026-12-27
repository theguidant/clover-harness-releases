export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Resume_Copy_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Resume_Copy_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't copy the command." |
*
* @param {Agent_Resume_Copy_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_resume_copy_failed: ((inputs?: Agent_Resume_Copy_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Resume_Copy_FailedInputs, {
    locale?: "en";
}, {}>;
