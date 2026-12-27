export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Kind_InInputs = {
    kind: NonNullable<unknown>;
    project: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ kind: NonNullable<unknown>, project: NonNullable<unknown> }} Now_Kind_InInputs */
/**
* | output |
* | --- |
* | "{kind}, {project}" |
*
* @param {Now_Kind_InInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_kind_in: ((inputs: Now_Kind_InInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Kind_InInputs, {
    locale?: "en";
}, {}>;
