export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Done_TodayInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Done_TodayInputs */
/**
* | output |
* | --- |
* | "Done today" |
*
* @param {Now_Done_TodayInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_done_today: ((inputs?: Now_Done_TodayInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Done_TodayInputs, {
    locale?: "en";
}, {}>;
