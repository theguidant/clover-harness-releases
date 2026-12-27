export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Blocked_TitleInputs = {
    name: NonNullable<unknown>;
    check: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown>, check: NonNullable<unknown> }} Derive_Blocked_TitleInputs */
/**
* | output |
* | --- |
* | "{name} blocked by {check}" |
*
* @param {Derive_Blocked_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_blocked_title: ((inputs: Derive_Blocked_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Blocked_TitleInputs, {
    locale?: "en";
}, {}>;
