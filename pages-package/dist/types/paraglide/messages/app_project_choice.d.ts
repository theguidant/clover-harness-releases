export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_Project_ChoiceInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_Project_ChoiceInputs */
/**
* | output |
* | --- |
* | "Project to show" |
*
* @param {App_Project_ChoiceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_project_choice: ((inputs?: App_Project_ChoiceInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Project_ChoiceInputs, {
    locale?: "en";
}, {}>;
