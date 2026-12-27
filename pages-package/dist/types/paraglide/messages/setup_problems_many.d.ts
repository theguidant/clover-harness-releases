export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Problems_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Setup_Problems_ManyInputs */
/**
* | output |
* | --- |
* | "{count} problems" |
*
* @param {Setup_Problems_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_problems_many: ((inputs: Setup_Problems_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Problems_ManyInputs, {
    locale?: "en";
}, {}>;
