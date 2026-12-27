import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { CatalogItem, CheckExample, CriticalActionSet, Feature, Language, Template } from "../contracts/catalog.js";
import { QuestionEntry } from "../contracts/question.js";
import { Answers } from "../contracts/settings.js";
import { ReadyChecks } from "../contracts/ready-checks.js";
import { readJson } from "../files/json.js";
import { parseYaml } from "../files/yaml.js";
function loadFolder(dir, schema) {
    const entries = new Map();
    const files = readdirSync(dir)
        .filter((file) => file.endsWith(".json"))
        .sort();
    for (const file of files) {
        const entry = readJson(join(dir, file), schema);
        entries.set(entry.name, entry);
    }
    return entries;
}
/** The answers setup uses until a project gives its own. Read alone by the parts that need nothing else of the catalog, such as a hook. */
export function defaultAnswers(dir) {
    return readJson(join(dir, "defaults.json"), Answers.strict());
}
/** The sets of critical actions of a catalog folder. Read alone by the check that refuses them. */
export function criticalActionSets(dir) {
    return loadFolder(join(dir, "critical-actions"), CriticalActionSet);
}
/** The languages a catalog folder knows, in its order. */
export function knownLanguages(dir) {
    return readJson(join(dir, "languages.json"), z.array(Language));
}
/** The ready-made checks of a catalog folder, for the tools a project may have. */
export function readyChecks(dir) {
    const file = join(dir, "ready-checks.yaml");
    return parseYaml(readFileSync(file, "utf8"), ReadyChecks, file);
}
/** The folder of a catalog that holds each item's faulty example, as `<item name>.json` (decision-123). */
export const EXAMPLES_DIR = "examples";
/** An item's faulty example in a catalog folder. Nothing when the catalog has none for it. */
export function checkExample(dir, item) {
    const file = join(dir, EXAMPLES_DIR, `${item}.json`);
    return existsSync(file) ? readJson(file, CheckExample) : undefined;
}
/** One item of a catalog folder, read alone. Nothing for an item the catalog does not hold, such as a project's own check. */
export function catalogItem(dir, name) {
    const file = join(dir, "items", `${name}.json`);
    return existsSync(file) ? readJson(file, CatalogItem) : undefined;
}
/** Reads every item and bundle of a catalog folder and checks each against its contract. */
export function loadCatalog(dir) {
    return {
        items: loadFolder(join(dir, "items"), CatalogItem),
        features: readJson(join(dir, "features.json"), z.array(Feature)),
        templates: loadFolder(join(dir, "templates"), Template),
        criticalActions: criticalActionSets(dir),
        defaults: defaultAnswers(dir),
        questions: readJson(join(dir, "questions.json"), z.array(QuestionEntry)),
    };
}
