export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Quiet_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Quiet_OneInputs */
/**
* | output |
* | --- |
* | "1 quiet chat" |
*
* @param {Now_Quiet_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_quiet_one: ((inputs?: Now_Quiet_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Quiet_OneInputs, {
    locale?: "en";
}, {}>;
