export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Blocked_DetailInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Blocked_DetailInputs */
/**
* | output |
* | --- |
* | "The agent can't continue until the check passes." |
*
* @param {Derive_Blocked_DetailInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_blocked_detail: ((inputs?: Derive_Blocked_DetailInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Blocked_DetailInputs, {
    locale?: "en";
}, {}>;
