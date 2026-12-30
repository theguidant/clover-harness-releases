export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_No_ReasonInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_No_ReasonInputs */
/**
* | output |
* | --- |
* | "The agent gave no reason." |
*
* @param {Checks_Change_No_ReasonInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_no_reason: ((inputs?: Checks_Change_No_ReasonInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_No_ReasonInputs, {
    locale?: "en";
}, {}>;
