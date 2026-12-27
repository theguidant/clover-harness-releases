export type LocalizedString = import('../runtime.js').LocalizedString;
export type Page_Tasks_AboutInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Page_Tasks_AboutInputs */
/**
* | output |
* | --- |
* | "To do, in progress, done and decisions" |
*
* @param {Page_Tasks_AboutInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const page_tasks_about: ((inputs?: Page_Tasks_AboutInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Page_Tasks_AboutInputs, {
    locale?: "en";
}, {}>;
