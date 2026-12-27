export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Put_Off_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Put_Off_OneInputs */
/**
* | output |
* | --- |
* | "1 deferred question" |
*
* @param {Now_Put_Off_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_put_off_one: ((inputs?: Now_Put_Off_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Put_Off_OneInputs, {
    locale?: "en";
}, {}>;
