export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Stop_TitleInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Owner_Stop_TitleInputs */
/**
* | output |
* | --- |
* | "Stop {name}?" |
*
* @param {Owner_Stop_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_stop_title: ((inputs: Owner_Stop_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Stop_TitleInputs, {
    locale?: "en";
}, {}>;
