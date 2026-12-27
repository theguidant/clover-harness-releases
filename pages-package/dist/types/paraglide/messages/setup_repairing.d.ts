export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_RepairingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_RepairingInputs */
/**
* | output |
* | --- |
* | "Repairing…" |
*
* @param {Setup_RepairingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_repairing: ((inputs?: Setup_RepairingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_RepairingInputs, {
    locale?: "en";
}, {}>;
