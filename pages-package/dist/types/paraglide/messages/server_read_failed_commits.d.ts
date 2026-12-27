export type LocalizedString = import('../runtime.js').LocalizedString;
export type Server_Read_Failed_CommitsInputs = {
    said: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ said: NonNullable<unknown> }} Server_Read_Failed_CommitsInputs */
/**
* | output |
* | --- |
* | "Couldn't read the commits. The harness returned: {said}" |
*
* @param {Server_Read_Failed_CommitsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const server_read_failed_commits: ((inputs: Server_Read_Failed_CommitsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Read_Failed_CommitsInputs, {
    locale?: "en";
}, {}>;
