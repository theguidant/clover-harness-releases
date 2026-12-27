export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Tasks_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Monitor_Tasks_ManyInputs */
/**
* | output |
* | --- |
* | "{count} tasks" |
*
* @param {Monitor_Tasks_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_tasks_many: ((inputs: Monitor_Tasks_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Tasks_ManyInputs, {
    locale?: "en";
}, {}>;
