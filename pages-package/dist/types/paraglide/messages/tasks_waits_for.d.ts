export type LocalizedString = import('../runtime.js').LocalizedString;
export type Tasks_Waits_ForInputs = {
    tasks: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ tasks: NonNullable<unknown> }} Tasks_Waits_ForInputs */
/**
* | output |
* | --- |
* | "Waits for {tasks}" |
*
* @param {Tasks_Waits_ForInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const tasks_waits_for: ((inputs: Tasks_Waits_ForInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_Waits_ForInputs, {
    locale?: "en";
}, {}>;
