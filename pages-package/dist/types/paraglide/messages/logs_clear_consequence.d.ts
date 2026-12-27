export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_Clear_ConsequenceInputs = {
    size: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ size: NonNullable<unknown> }} Logs_Clear_ConsequenceInputs */
/**
* | output |
* | --- |
* | "This deletes {size} of logs and can't be undone. Agents can no longer look up what happened before now." |
*
* @param {Logs_Clear_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_clear_consequence: ((inputs: Logs_Clear_ConsequenceInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_Clear_ConsequenceInputs, {
    locale?: "en";
}, {}>;
