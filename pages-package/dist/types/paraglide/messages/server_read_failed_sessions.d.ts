export type LocalizedString = import('../runtime.js').LocalizedString;
export type Server_Read_Failed_SessionsInputs = {
    said: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ said: NonNullable<unknown> }} Server_Read_Failed_SessionsInputs */
/**
* | output |
* | --- |
* | "Couldn't read the sessions. The harness returned: {said}" |
*
* @param {Server_Read_Failed_SessionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const server_read_failed_sessions: ((inputs: Server_Read_Failed_SessionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Read_Failed_SessionsInputs, {
    locale?: "en";
}, {}>;
