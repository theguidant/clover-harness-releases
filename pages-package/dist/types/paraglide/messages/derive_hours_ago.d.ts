export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Hours_AgoInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Derive_Hours_AgoInputs */
/**
* | output |
* | --- |
* | "{count}h ago" |
*
* @param {Derive_Hours_AgoInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_hours_ago: ((inputs: Derive_Hours_AgoInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Hours_AgoInputs, {
    locale?: "en";
}, {}>;
