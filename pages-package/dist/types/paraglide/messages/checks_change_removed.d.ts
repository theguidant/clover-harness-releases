export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_RemovedInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Checks_Change_RemovedInputs */
/**
* | output |
* | --- |
* | "Removed {name}" |
*
* @param {Checks_Change_RemovedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_removed: ((inputs: Checks_Change_RemovedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_RemovedInputs, {
    locale?: "en";
}, {}>;
