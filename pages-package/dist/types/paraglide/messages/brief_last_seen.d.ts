export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_Last_SeenInputs = {
    ago: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ ago: NonNullable<unknown> }} Brief_Last_SeenInputs */
/**
* | output |
* | --- |
* | "Last seen {ago}" |
*
* @param {Brief_Last_SeenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_last_seen: ((inputs: Brief_Last_SeenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Last_SeenInputs, {
    locale?: "en";
}, {}>;
