export type LocalizedString = import('../runtime.js').LocalizedString;
export type Tasks_Waits_For_YouInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Tasks_Waits_For_YouInputs */
/**
* | output |
* | --- |
* | "Waits for you" |
*
* @param {Tasks_Waits_For_YouInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const tasks_waits_for_you: ((inputs?: Tasks_Waits_For_YouInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_Waits_For_YouInputs, {
    locale?: "en";
}, {}>;
