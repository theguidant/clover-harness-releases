export type LocalizedString = import('../runtime.js').LocalizedString;
export type Chat_Tab_StepsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Chat_Tab_StepsInputs */
/**
* | output |
* | --- |
* | "Steps" |
*
* @param {Chat_Tab_StepsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const chat_tab_steps: ((inputs?: Chat_Tab_StepsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_Tab_StepsInputs, {
    locale?: "en";
}, {}>;
