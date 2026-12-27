export type LocalizedString = import('../runtime.js').LocalizedString;
export type Server_Read_Failed_Check_LogInputs = {
    said: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ said: NonNullable<unknown> }} Server_Read_Failed_Check_LogInputs */
/**
* | output |
* | --- |
* | "Couldn't read the check log. The harness returned: {said}" |
*
* @param {Server_Read_Failed_Check_LogInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const server_read_failed_check_log: ((inputs: Server_Read_Failed_Check_LogInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Read_Failed_Check_LogInputs, {
    locale?: "en";
}, {}>;
