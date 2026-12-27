export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Days_AgoInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Derive_Days_AgoInputs */
/**
* | output |
* | --- |
* | "{count}d ago" |
*
* @param {Derive_Days_AgoInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_days_ago: ((inputs: Derive_Days_AgoInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Days_AgoInputs, {
    locale?: "en";
}, {}>;
