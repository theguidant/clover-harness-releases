export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_AcceptingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_AcceptingInputs */
/**
* | output |
* | --- |
* | "Accepting…" |
*
* @param {Checks_Change_AcceptingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_accepting: ((inputs?: Checks_Change_AcceptingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_AcceptingInputs, {
    locale?: "en";
}, {}>;
