import type { SettingsPlaces } from "../agent.js";
/**
 * Why the harness cannot count on Claude Code's hooks in a project, or nothing when they are on.
 * The order is Claude Code's own: the project's local file, the project's shared file, then the user's file.
 * A file further down cannot switch them off again once one above says they are on.
 * A file that cannot be read may hold the switch, so the harness cannot tell and says so.
 * Not seen from here: settings an administrator manages, and settings given on Claude Code's command line.
 */
export declare function hooksOff({ projectDir, homeDir }: SettingsPlaces): string | undefined;
