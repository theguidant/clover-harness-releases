export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_AddedInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Checks_Change_AddedInputs */
/**
* | output |
* | --- |
* | "Added {name}" |
*
* @param {Checks_Change_AddedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_added: ((inputs: Checks_Change_AddedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_AddedInputs, {
    locale?: "en";
}, {}>;
