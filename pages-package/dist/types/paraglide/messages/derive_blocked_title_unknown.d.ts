export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Blocked_Title_UnknownInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Derive_Blocked_Title_UnknownInputs */
/**
* | output |
* | --- |
* | "{name} blocked by a check" |
*
* @param {Derive_Blocked_Title_UnknownInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_blocked_title_unknown: ((inputs: Derive_Blocked_Title_UnknownInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Blocked_Title_UnknownInputs, {
    locale?: "en";
}, {}>;
