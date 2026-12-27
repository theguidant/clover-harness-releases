export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_SizeInputs = {
    count: NonNullable<unknown>;
    size: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown>, size: NonNullable<unknown> }} Logs_SizeInputs */
/**
* | output |
* | --- |
* | "{count} files, {size}" |
*
* @param {Logs_SizeInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_size: ((inputs: Logs_SizeInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_SizeInputs, {
    locale?: "en";
}, {}>;
