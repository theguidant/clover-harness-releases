export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Steps_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Steps_OneInputs */
/**
* | output |
* | --- |
* | "1 step" |
*
* @param {Monitor_Steps_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_steps_one: ((inputs?: Monitor_Steps_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Steps_OneInputs, {
    locale?: "en";
}, {}>;
