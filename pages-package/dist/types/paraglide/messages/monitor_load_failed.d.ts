export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Load_FailedInputs = {
    message: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ message: NonNullable<unknown> }} Monitor_Load_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't load the monitor: {message}" |
*
* @param {Monitor_Load_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_load_failed: ((inputs: Monitor_Load_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Load_FailedInputs, {
    locale?: "en";
}, {}>;
