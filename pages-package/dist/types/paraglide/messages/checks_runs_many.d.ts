export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Runs_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Checks_Runs_ManyInputs */
/**
* | output |
* | --- |
* | "{count} runs" |
*
* @param {Checks_Runs_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_runs_many: ((inputs: Checks_Runs_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Runs_ManyInputs, {
    locale?: "en";
}, {}>;
