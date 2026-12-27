export type LocalizedString = import('../runtime.js').LocalizedString;
export type Tasks_No_UpdateInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Tasks_No_UpdateInputs */
/**
* | output |
* | --- |
* | "No update for {count}d" |
*
* @param {Tasks_No_UpdateInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const tasks_no_update: ((inputs: Tasks_No_UpdateInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_No_UpdateInputs, {
    locale?: "en";
}, {}>;
