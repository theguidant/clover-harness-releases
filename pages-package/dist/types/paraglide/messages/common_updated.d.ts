export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_UpdatedInputs = {
    ago: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ ago: NonNullable<unknown> }} Common_UpdatedInputs */
/**
* | output |
* | --- |
* | "Updated {ago}" |
*
* @param {Common_UpdatedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_updated: ((inputs: Common_UpdatedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_UpdatedInputs, {
    locale?: "en";
}, {}>;
