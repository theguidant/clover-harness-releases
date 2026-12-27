export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_Turned_OnInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_Turned_OnInputs */
/**
* | output |
* | --- |
* | "Notifications turned on." |
*
* @param {Notifications_Turned_OnInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_turned_on: ((inputs?: Notifications_Turned_OnInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_Turned_OnInputs, {
    locale?: "en";
}, {}>;
