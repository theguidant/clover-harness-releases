import type { Catalog } from "../catalog/catalog.js";
import { type CombinedItem } from "../contracts/catalog.js";
import type { Answers } from "../contracts/settings.js";
/**
 * What is wrong with each of the project's items that has the name of an item of the catalog, on or not: a name always
 * means one thing. Empty when none has. A newer harness can bring this about in a project whose checks were fine before.
 */
export declare function nameClashes(catalog: Catalog, projectItems: readonly CombinedItem[]): string[];
/** What a project switched off: whole features, and parts of the others. */
export interface SwitchedOff {
    features: readonly string[];
    items: readonly string[];
}
/** What a project's answers switch off. */
export declare function switchedOff({ featuresOff, checksOff }: Pick<Answers, "featuresOff" | "checksOff">): SwitchedOff;
/** Whether an item of the catalog is off: it was switched off, its feature was, or an item it cannot do without is off. */
export declare function isOff(name: string, catalog: Catalog, off: SwitchedOff): boolean;
/** Whether the checks a project adds itself run: not while the item that stands for them is off. */
export declare function takesProjectChecks(catalog: Catalog, off: SwitchedOff): boolean;
/**
 * The items that are on for a project: those of the catalog, each with the activity that switched it on first,
 * then those the project added itself, as they are. A project's item may not have the name of an item of the catalog.
 * What the project switched off is left out; an item that belongs to no feature can't be.
 */
export declare function combine(activities: readonly string[], catalog: Catalog, projectItems: readonly CombinedItem[], off: SwitchedOff): CombinedItem[];
