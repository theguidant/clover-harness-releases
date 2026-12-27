export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Open_In_WhereInputs = {
    host: NonNullable<unknown>;
    where: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ host: NonNullable<unknown>, where: NonNullable<unknown> }} Panel_Open_In_WhereInputs */
/**
* | output |
* | --- |
* | "Open in {host}: {where}" |
*
* @param {Panel_Open_In_WhereInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_open_in_where: ((inputs: Panel_Open_In_WhereInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Open_In_WhereInputs, {
    locale?: "en";
}, {}>;
