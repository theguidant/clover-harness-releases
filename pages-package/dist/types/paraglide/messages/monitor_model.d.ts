export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_ModelInputs = {
    model: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ model: NonNullable<unknown> }} Monitor_ModelInputs */
/**
* | output |
* | --- |
* | "Model: {model}" |
*
* @param {Monitor_ModelInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_model: ((inputs: Monitor_ModelInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_ModelInputs, {
    locale?: "en";
}, {}>;
