export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Run_Blocked_AgainInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Run_Blocked_AgainInputs */
/**
* | output |
* | --- |
* | "Blocked again" |
*
* @param {Words_Run_Blocked_AgainInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_run_blocked_again: ((inputs?: Words_Run_Blocked_AgainInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Run_Blocked_AgainInputs, {
    locale?: "en";
}, {}>;
