export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Moment_Session_StartInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Moment_Session_StartInputs */
/**
* | output |
* | --- |
* | "Session start" |
*
* @param {Words_Moment_Session_StartInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_moment_session_start: ((inputs?: Words_Moment_Session_StartInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Moment_Session_StartInputs, {
    locale?: "en";
}, {}>;
