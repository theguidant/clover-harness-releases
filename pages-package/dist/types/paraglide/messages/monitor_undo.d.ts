export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_UndoInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_UndoInputs */
/**
* | output |
* | --- |
* | "Undo" |
*
* @param {Monitor_UndoInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_undo: ((inputs?: Monitor_UndoInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_UndoInputs, {
    locale?: "en";
}, {}>;
