export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_AcceptedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_AcceptedInputs */
/**
* | output |
* | --- |
* | "Change accepted." |
*
* @param {Checks_Change_AcceptedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_accepted: ((inputs?: Checks_Change_AcceptedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_AcceptedInputs, {
    locale?: "en";
}, {}>;
