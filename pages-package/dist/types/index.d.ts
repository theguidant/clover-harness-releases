/** The dashboard's pages, for any Svelte app: the harness's own dashboard, and Clover's. */
export { default as HarnessPages } from "./harness-pages.svelte";
/** A row of a settings list, for what an app adds to the pages' settings. */
export { default as SettingsRow } from "./lib/components/rows/row.svelte";
export { ALL_PROJECTS, pageNamed, type PageKey, type Place } from "./lib/rules/pages.ts";
/** How a call reaches the harness's server, for an app that hands over its own fetch. */
export type { HarnessFetch } from "./lib/harness/client.ts";
