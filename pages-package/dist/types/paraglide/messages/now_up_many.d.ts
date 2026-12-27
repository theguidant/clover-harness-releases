export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Up_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Now_Up_ManyInputs */
/**
* | output |
* | --- |
* | "{count} commands in the background" |
*
* @param {Now_Up_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_up_many: ((inputs: Now_Up_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Up_ManyInputs, {
    locale?: "en";
}, {}>;
