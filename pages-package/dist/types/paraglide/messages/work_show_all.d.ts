export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_Show_AllInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Work_Show_AllInputs */
/**
* | output |
* | --- |
* | "Show all {count}" |
*
* @param {Work_Show_AllInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_show_all: ((inputs: Work_Show_AllInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_Show_AllInputs, {
    locale?: "en";
}, {}>;
