export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Update_TitleInputs = {
    project: NonNullable<unknown>;
    version: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ project: NonNullable<unknown>, version: NonNullable<unknown> }} Setup_Update_TitleInputs */
/**
* | output |
* | --- |
* | "Update {project} to {version}?" |
*
* @param {Setup_Update_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_update_title: ((inputs: Setup_Update_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Update_TitleInputs, {
    locale?: "en";
}, {}>;
