export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Side_OpenedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Side_OpenedInputs */
/**
* | output |
* | --- |
* | "Side chat opened." |
*
* @param {Owner_Side_OpenedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_side_opened: ((inputs?: Owner_Side_OpenedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Side_OpenedInputs, {
    locale?: "en";
}, {}>;
