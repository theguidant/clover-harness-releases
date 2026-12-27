export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Runs_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Runs_OneInputs */
/**
* | output |
* | --- |
* | "1 run" |
*
* @param {Checks_Runs_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_runs_one: ((inputs?: Checks_Runs_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Runs_OneInputs, {
    locale?: "en";
}, {}>;
