export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_In_ProjectInputs = {
    project: NonNullable<unknown>;
    message: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ project: NonNullable<unknown>, message: NonNullable<unknown> }} App_In_ProjectInputs */
/**
* | output |
* | --- |
* | "{project}: {message}" |
*
* @param {App_In_ProjectInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_in_project: ((inputs: App_In_ProjectInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_In_ProjectInputs, {
    locale?: "en";
}, {}>;
