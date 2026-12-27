export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_HelpInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_HelpInputs */
/**
* | output |
* | --- |
* | "Get notified when work waits for you, fails or stalls. Applies to all projects on this Mac." |
*
* @param {Notifications_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_help: ((inputs?: Notifications_HelpInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_HelpInputs, {
    locale?: "en";
}, {}>;
