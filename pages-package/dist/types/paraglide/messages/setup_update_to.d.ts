export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Update_ToInputs = {
    version: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ version: NonNullable<unknown> }} Setup_Update_ToInputs */
/**
* | output |
* | --- |
* | "Update to {version}" |
*
* @param {Setup_Update_ToInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_update_to: ((inputs: Setup_Update_ToInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Update_ToInputs, {
    locale?: "en";
}, {}>;
