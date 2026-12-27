export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Fold_WrongInputs = {
    count: NonNullable<unknown>;
    wrong: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown>, wrong: NonNullable<unknown> }} Checks_Fold_WrongInputs */
/**
* | output |
* | --- |
* | "{count} checks, {wrong} with a problem" |
*
* @param {Checks_Fold_WrongInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_fold_wrong: ((inputs: Checks_Fold_WrongInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Fold_WrongInputs, {
    locale?: "en";
}, {}>;
