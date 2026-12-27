export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Task_CreatedInputs = {
    date: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ date: NonNullable<unknown> }} Panel_Task_CreatedInputs */
/**
* | output |
* | --- |
* | "Created {date}" |
*
* @param {Panel_Task_CreatedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_task_created: ((inputs: Panel_Task_CreatedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Task_CreatedInputs, {
    locale?: "en";
}, {}>;
