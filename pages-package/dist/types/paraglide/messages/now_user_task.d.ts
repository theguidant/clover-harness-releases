export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_User_TaskInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_User_TaskInputs */
/**
* | output |
* | --- |
* | "Task for you" |
*
* @param {Now_User_TaskInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_user_task: ((inputs?: Now_User_TaskInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_User_TaskInputs, {
    locale?: "en";
}, {}>;
