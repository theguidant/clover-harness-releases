export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_FieldInputs = {
    field: NonNullable<unknown>;
    was: NonNullable<unknown>;
    now: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ field: NonNullable<unknown>, was: NonNullable<unknown>, now: NonNullable<unknown> }} Checks_Change_FieldInputs */
/**
* | output |
* | --- |
* | "{field}: {was} → {now}" |
*
* @param {Checks_Change_FieldInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_field: ((inputs: Checks_Change_FieldInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_FieldInputs, {
    locale?: "en";
}, {}>;
