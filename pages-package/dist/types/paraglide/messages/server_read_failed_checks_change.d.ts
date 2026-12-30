export type LocalizedString = import('../runtime.js').LocalizedString;
export type Server_Read_Failed_Checks_ChangeInputs = {
    said: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ said: NonNullable<unknown> }} Server_Read_Failed_Checks_ChangeInputs */
/**
* | output |
* | --- |
* | "Couldn't read the change to the checks. The harness returned: {said}" |
*
* @param {Server_Read_Failed_Checks_ChangeInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const server_read_failed_checks_change: ((inputs: Server_Read_Failed_Checks_ChangeInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Read_Failed_Checks_ChangeInputs, {
    locale?: "en";
}, {}>;
