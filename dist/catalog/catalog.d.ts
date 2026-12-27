import { CatalogItem, CheckExample, CriticalActionSet, Feature, Language, Template } from "../contracts/catalog.js";
import { QuestionEntry } from "../contracts/question.js";
import { Answers } from "../contracts/settings.js";
import { ReadyChecks } from "../contracts/ready-checks.js";
export interface Catalog {
    items: ReadonlyMap<string, CatalogItem>;
    /** The jobs the harness does, in the order they are shown. */
    features: readonly Feature[];
    templates: ReadonlyMap<string, Template>;
    /** The sets of critical actions a project can take. */
    criticalActions: ReadonlyMap<string, CriticalActionSet>;
    /** The answers setup uses until a project gives its own. */
    defaults: Answers;
    /** The setup questions, in the order they are asked. */
    questions: QuestionEntry[];
}
/** The answers setup uses until a project gives its own. Read alone by the parts that need nothing else of the catalog, such as a hook. */
export declare function defaultAnswers(dir: string): Answers;
/** The sets of critical actions of a catalog folder. Read alone by the check that refuses them. */
export declare function criticalActionSets(dir: string): Map<string, CriticalActionSet>;
/** The languages a catalog folder knows, in its order. */
export declare function knownLanguages(dir: string): Language[];
/** The ready-made checks of a catalog folder, for the tools a project may have. */
export declare function readyChecks(dir: string): ReadyChecks;
/** The folder of a catalog that holds each item's faulty example, as `<item name>.json` (decision-123). */
export declare const EXAMPLES_DIR = "examples";
/** An item's faulty example in a catalog folder. Nothing when the catalog has none for it. */
export declare function checkExample(dir: string, item: string): CheckExample | undefined;
/** One item of a catalog folder, read alone. Nothing for an item the catalog does not hold, such as a project's own check. */
export declare function catalogItem(dir: string, name: string): CatalogItem | undefined;
/** Reads every item and bundle of a catalog folder and checks each against its contract. */
export declare function loadCatalog(dir: string): Catalog;
