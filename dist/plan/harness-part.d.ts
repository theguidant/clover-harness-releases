import type { RunContext } from "../checks/check.js";
/** What an item is to the rules file: the check it runs, with its options. */
interface Runs {
    run: {
        check: string;
        options?: unknown;
    };
}
/**
 * The harness's part of AGENTS.md for these items, markers included, with line feeds: the rules each item's check gives,
 * in the order of the items (decision-27). Nothing when no check gives any.
 */
export declare function harnessPart(items: readonly Runs[], context: RunContext): string | undefined;
export {};
