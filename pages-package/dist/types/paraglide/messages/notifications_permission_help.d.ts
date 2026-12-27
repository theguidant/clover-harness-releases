export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_Permission_HelpInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_Permission_HelpInputs */
/**
* | output |
* | --- |
* | "If no notification appears, allow notifications for Script Editor in System Settings." |
*
* @param {Notifications_Permission_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_permission_help: ((inputs?: Notifications_Permission_HelpInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_Permission_HelpInputs, {
    locale?: "en";
}, {}>;
