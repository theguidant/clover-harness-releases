export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Doc_Load_FailedInputs = {
    message: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ message: NonNullable<unknown> }} Panel_Doc_Load_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't load the document. {message}" |
*
* @param {Panel_Doc_Load_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_doc_load_failed: ((inputs: Panel_Doc_Load_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Doc_Load_FailedInputs, {
    locale?: "en";
}, {}>;
