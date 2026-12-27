export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Details_FailedInputs = {
    message: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ message: NonNullable<unknown> }} Monitor_Details_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't load the details. {message}" |
*
* @param {Monitor_Details_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_details_failed: ((inputs: Monitor_Details_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Details_FailedInputs, {
    locale?: "en";
}, {}>;
