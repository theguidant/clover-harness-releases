export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Count_UnitInputs = {
    done: NonNullable<unknown>;
    unit: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ done: NonNullable<unknown>, unit: NonNullable<unknown> }} Monitor_Count_UnitInputs */
/**
* | output |
* | --- |
* | "{done} {unit}" |
*
* @param {Monitor_Count_UnitInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_count_unit: ((inputs: Monitor_Count_UnitInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Count_UnitInputs, {
    locale?: "en";
}, {}>;
