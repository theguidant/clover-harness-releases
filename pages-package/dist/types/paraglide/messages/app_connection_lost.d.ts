export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_Connection_LostInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_Connection_LostInputs */
/**
* | output |
* | --- |
* | "Connection to Clover Harness lost. Reconnecting…" |
*
* @param {App_Connection_LostInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_connection_lost: ((inputs?: App_Connection_LostInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Connection_LostInputs, {
    locale?: "en";
}, {}>;
