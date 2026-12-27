export type LocalizedString = import('../runtime.js').LocalizedString;
export type Page_TasksInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Page_TasksInputs */
/**
* | output |
* | --- |
* | "Tasks" |
*
* @param {Page_TasksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const page_tasks: ((inputs?: Page_TasksInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Page_TasksInputs, {
    locale?: "en";
}, {}>;
