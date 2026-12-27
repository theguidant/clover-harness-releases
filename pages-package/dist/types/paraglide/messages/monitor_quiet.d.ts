export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_QuietInputs = {
    duration: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ duration: NonNullable<unknown> }} Monitor_QuietInputs */
/**
* | output |
* | --- |
* | "No activity for {duration}" |
*
* @param {Monitor_QuietInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_quiet: ((inputs: Monitor_QuietInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_QuietInputs, {
    locale?: "en";
}, {}>;
