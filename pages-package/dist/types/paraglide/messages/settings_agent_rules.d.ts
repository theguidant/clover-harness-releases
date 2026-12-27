export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Agent_RulesInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Agent_RulesInputs */
/**
* | output |
* | --- |
* | "Agent rules" |
*
* @param {Settings_Agent_RulesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_agent_rules: ((inputs?: Settings_Agent_RulesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Agent_RulesInputs, {
    locale?: "en";
}, {}>;
