export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Quiet_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Now_Quiet_ManyInputs */
/**
* | output |
* | --- |
* | "{count} quiet chats" |
*
* @param {Now_Quiet_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_quiet_many: ((inputs: Now_Quiet_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Quiet_ManyInputs, {
    locale?: "en";
}, {}>;
