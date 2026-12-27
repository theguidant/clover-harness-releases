export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Show_DismissedInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Monitor_Show_DismissedInputs */
/**
* | output |
* | --- |
* | "Show dismissed ({count})" |
*
* @param {Monitor_Show_DismissedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_show_dismissed: ((inputs: Monitor_Show_DismissedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Show_DismissedInputs, {
    locale?: "en";
}, {}>;
