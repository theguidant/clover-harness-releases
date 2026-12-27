export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_Mac_OnlyInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_Mac_OnlyInputs */
/**
* | output |
* | --- |
* | "Notifications are only available on macOS." |
*
* @param {Notifications_Mac_OnlyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_mac_only: ((inputs?: Notifications_Mac_OnlyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_Mac_OnlyInputs, {
    locale?: "en";
}, {}>;
