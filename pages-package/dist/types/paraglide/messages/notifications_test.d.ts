export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_TestInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_TestInputs */
/**
* | output |
* | --- |
* | "Send test" |
*
* @param {Notifications_TestInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_test: ((inputs?: Notifications_TestInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_TestInputs, {
    locale?: "en";
}, {}>;
