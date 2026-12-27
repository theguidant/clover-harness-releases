export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_Size_OneInputs = {
    size: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ size: NonNullable<unknown> }} Logs_Size_OneInputs */
/**
* | output |
* | --- |
* | "1 file, {size}" |
*
* @param {Logs_Size_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_size_one: ((inputs: Logs_Size_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_Size_OneInputs, {
    locale?: "en";
}, {}>;
