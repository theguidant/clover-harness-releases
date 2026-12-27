export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Fold_FineInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Checks_Fold_FineInputs */
/**
* | output |
* | --- |
* | "{count} checks, no problems" |
*
* @param {Checks_Fold_FineInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_fold_fine: ((inputs: Checks_Fold_FineInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Fold_FineInputs, {
    locale?: "en";
}, {}>;
