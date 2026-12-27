export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Mode_ReadyInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Mode_ReadyInputs */
/**
* | output |
* | --- |
* | "Nothing left. Setup mode ends when the next chat starts." |
*
* @param {Setup_Mode_ReadyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_mode_ready: ((inputs?: Setup_Mode_ReadyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Mode_ReadyInputs, {
    locale?: "en";
}, {}>;
