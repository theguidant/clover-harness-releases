export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Part_OfInputs = {
    id: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ id: NonNullable<unknown> }} Panel_Part_OfInputs */
/**
* | output |
* | --- |
* | "Part of {id}" |
*
* @param {Panel_Part_OfInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_part_of: ((inputs: Panel_Part_OfInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Part_OfInputs, {
    locale?: "en";
}, {}>;
