export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Open_WorkspaceInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Open_WorkspaceInputs */
/**
* | output |
* | --- |
* | "Open workspace" |
*
* @param {Agent_Open_WorkspaceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_open_workspace: ((inputs?: Agent_Open_WorkspaceInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Open_WorkspaceInputs, {
    locale?: "en";
}, {}>;
