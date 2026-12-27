import * as z from "zod";
/**
 * Claude Code's settings file of a project, which the harness shares with the project: how the harness's part is found
 * in it, and how the file reads with that part as it must be and the project's own content as it is.
 */
/** Where Claude Code keeps its hooks inside the settings file, and the hooks inside a group. */
export declare const HOOKS_KEY = "hooks";
/** Any JSON object. Read this way, its keys stay in the order the project wrote them. */
declare const Json: z.ZodRecord<z.ZodString, z.ZodUnknown>;
export type Json = z.infer<typeof Json>;
/** Claude Code's hooks: for each hook name, groups that each hold a list of hooks. */
declare const Groups: z.ZodRecord<z.ZodString, z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
export type Groups = z.infer<typeof Groups>;
/**
 * What the harness keeps in the file besides its hooks: Claude Code's own switch and rule for what an item's check guards.
 * While an item asks for one, it is the harness's: set to the harness's value, whatever the project wrote there.
 * When no item asks, the harness takes out what holds its own value and leaves any other value, which is the project's.
 */
export interface Guards {
    /** True when the switch that stops a sub-agent starting another must be on. */
    nesting: boolean;
    /** True when the rule that refuses a fork must be listed. */
    forkRule: boolean;
}
/** The harness's part besides its hooks, as one shape: its switches when there are any, and the fork rule when it is listed. */
export declare function guardsShape(switches: Json, forkRule: boolean): Json;
/** The harness's groups by hook name in one fixed order, then the rest of its part, as text. Nothing when there is none. */
export declare function partText(groupsByName: Groups, others: Json): string | undefined;
export declare function part(text: string, guards: Guards): string | undefined;
/**
 * The file's text with the wanted groups in it and the project's own content as it is.
 * A wanted group goes where the harness's old one was, or after the project's groups when there was none.
 */
export declare function withPart(existing: string | undefined, wanted: Groups, guards: Guards): string | undefined;
export {};
