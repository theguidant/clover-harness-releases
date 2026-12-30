export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_ChangedInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Checks_Change_ChangedInputs */
/**
* | output |
* | --- |
* | "Changed {name}" |
*
* @param {Checks_Change_ChangedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_changed: ((inputs: Checks_Change_ChangedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_ChangedInputs, {
    locale?: "en";
}, {}>;
