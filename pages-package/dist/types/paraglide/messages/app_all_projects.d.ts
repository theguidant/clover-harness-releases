export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_All_ProjectsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_All_ProjectsInputs */
/**
* | output |
* | --- |
* | "All projects" |
*
* @param {App_All_ProjectsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_all_projects: ((inputs?: App_All_ProjectsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_All_ProjectsInputs, {
    locale?: "en";
}, {}>;
