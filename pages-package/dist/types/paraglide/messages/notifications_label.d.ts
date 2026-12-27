export type LocalizedString = import('../runtime.js').LocalizedString;
export type Notifications_LabelInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notifications_LabelInputs */
/**
* | output |
* | --- |
* | "Mac notifications" |
*
* @param {Notifications_LabelInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const notifications_label: ((inputs?: Notifications_LabelInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_LabelInputs, {
    locale?: "en";
}, {}>;
