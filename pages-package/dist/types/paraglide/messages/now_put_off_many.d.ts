export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Put_Off_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Now_Put_Off_ManyInputs */
/**
* | output |
* | --- |
* | "{count} deferred questions" |
*
* @param {Now_Put_Off_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_put_off_many: ((inputs: Now_Put_Off_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Put_Off_ManyInputs, {
    locale?: "en";
}, {}>;
