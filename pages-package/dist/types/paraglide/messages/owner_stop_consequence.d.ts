export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Stop_ConsequenceInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Stop_ConsequenceInputs */
/**
* | output |
* | --- |
* | "The agent's session ends. Its task stays in progress." |
*
* @param {Owner_Stop_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_stop_consequence: ((inputs?: Owner_Stop_ConsequenceInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Stop_ConsequenceInputs, {
    locale?: "en";
}, {}>;
