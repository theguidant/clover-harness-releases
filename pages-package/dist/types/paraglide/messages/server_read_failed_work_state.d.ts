export type LocalizedString = import('../runtime.js').LocalizedString;
export type Server_Read_Failed_Work_StateInputs = {
    said: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ said: NonNullable<unknown> }} Server_Read_Failed_Work_StateInputs */
/**
* | output |
* | --- |
* | "Couldn't read the tasks and decisions. The harness returned: {said}" |
*
* @param {Server_Read_Failed_Work_StateInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const server_read_failed_work_state: ((inputs: Server_Read_Failed_Work_StateInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Read_Failed_Work_StateInputs, {
    locale?: "en";
}, {}>;
