import type { VersionControl } from "../version-control/version-control.js";
/**
 * The languages the project's files are written in, read from the endings of their names, most files first: the files git
 * holds or would take, outside the harness's own folder. Read whenever they are needed and never stored, so a language the project takes up counts at once
 * (owner's choice of 2026-12-20, TASK-59). None in a project with no file of a known language.
 */
export declare function languagesOf(versionControl: VersionControl, projectDir: string, catalogDir: string): string[];
