export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Let_Go_After_Three_BlocksInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Let_Go_After_Three_BlocksInputs */
/**
* | output |
* | --- |
* | "The agent was let through after 3 blocks in a row." |
*
* @param {Words_Let_Go_After_Three_BlocksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_let_go_after_three_blocks: ((inputs?: Words_Let_Go_After_Three_BlocksInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Let_Go_After_Three_BlocksInputs, {
    locale?: "en";
}, {}>;
