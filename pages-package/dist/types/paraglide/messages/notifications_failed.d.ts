export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't update notifications." |
*
* @param {Notifications_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_failed: ((inputs?: Notifications_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_FailedInputs, {
    locale?: "en";
}, {}>;
