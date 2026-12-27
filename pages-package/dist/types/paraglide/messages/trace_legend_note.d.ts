export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Legend_NoteInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Legend_NoteInputs */
/**
* | output |
* | --- |
* | "Note to agent" |
*
* @param {Trace_Legend_NoteInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_legend_note: ((inputs?: Trace_Legend_NoteInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Legend_NoteInputs, {
    locale?: "en";
}, {}>;
