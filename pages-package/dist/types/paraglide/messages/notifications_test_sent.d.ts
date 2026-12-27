export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_Test_SentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_Test_SentInputs */
/**
* | output |
* | --- |
* | "Test notification sent." |
*
* @param {Notifications_Test_SentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_test_sent: ((inputs?: Notifications_Test_SentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_Test_SentInputs, {
    locale?: "en";
}, {}>;
