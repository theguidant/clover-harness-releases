export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_Read_FailedInputs = {
    message: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ message: NonNullable<unknown> }} Projects_Read_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't read the projects. {message} Trying again…" |
*
* @param {Projects_Read_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_read_failed: ((inputs: Projects_Read_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Read_FailedInputs, {
    locale?: "en";
}, {}>;
