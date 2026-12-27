export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Running_ForInputs = {
    duration: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ duration: NonNullable<unknown> }} Monitor_Running_ForInputs */
/**
* | output |
* | --- |
* | "Running for {duration}" |
*
* @param {Monitor_Running_ForInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_running_for: ((inputs: Monitor_Running_ForInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Running_ForInputs, {
    locale?: "en";
}, {}>;
