export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_Turned_OffInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_Turned_OffInputs */
/**
* | output |
* | --- |
* | "Notifications turned off." |
*
* @param {Notifications_Turned_OffInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_turned_off: ((inputs?: Notifications_Turned_OffInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_Turned_OffInputs, {
    locale?: "en";
}, {}>;
