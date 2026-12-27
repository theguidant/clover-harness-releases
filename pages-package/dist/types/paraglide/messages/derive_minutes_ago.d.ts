export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Minutes_AgoInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Derive_Minutes_AgoInputs */
/**
* | output |
* | --- |
* | "{count}m ago" |
*
* @param {Derive_Minutes_AgoInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_minutes_ago: ((inputs: Derive_Minutes_AgoInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Minutes_AgoInputs, {
    locale?: "en";
}, {}>;
