export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Check_TitleInputs = {
    name: NonNullable<unknown>;
    status: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown>, status: NonNullable<unknown> }} Derive_Check_TitleInputs */
/**
* | output |
* | --- |
* | "{name}: {status}" |
*
* @param {Derive_Check_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_check_title: ((inputs: Derive_Check_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_TitleInputs, {
    locale?: "en";
}, {}>;
