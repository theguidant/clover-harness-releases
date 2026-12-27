export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Runs_Show_AllInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Panel_Runs_Show_AllInputs */
/**
* | output |
* | --- |
* | "Show all {count} runs" |
*
* @param {Panel_Runs_Show_AllInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_runs_show_all: ((inputs: Panel_Runs_Show_AllInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Runs_Show_AllInputs, {
    locale?: "en";
}, {}>;
