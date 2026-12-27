export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_No_UpdateInputs = {
    duration: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ duration: NonNullable<unknown> }} Monitor_No_UpdateInputs */
/**
* | output |
* | --- |
* | "No update for {duration}" |
*
* @param {Monitor_No_UpdateInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_no_update: ((inputs: Monitor_No_UpdateInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_No_UpdateInputs, {
    locale?: "en";
}, {}>;
