import { readdirSync } from "node:fs";
import * as z from "zod";
import { Name } from "../contracts/name.js";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
import { allowed, defineCheck, stopOrTell } from "./check.js";
import { inReadme, inWorkState } from "./map-place.js";
import { commandOf, ruleText } from "./rule-text.js";
const Options = z.strictObject({
    /** The title of the current document that holds the map. */
    title: z.string().min(1),
    /** The item that keeps the project's documents. While it is off, the map is in the README. */
    documents: Name,
    /** The rules on the map for the agent, relative to the catalog folder. */
    rules: z.string().min(1),
    /** What each standard folder is for, by its name (decision-106): the line setup writes for it. */
    standard: z.record(z.string().min(1), z.string().min(1)),
});
/** A line of the map: a top-level folder in backquotes, with a slash, at the start of a list item, such as "- `src/`: the code". */
const MAP_LINE = /^- `([^`/]+)\/`/gm;
/**
 * The project's top-level folders, by name. A folder whose name starts with a dot is a tool's own and is left out. So is
 * one that is kept out of version control, such as a build's: another copy of the project does not have it.
 */
function topFolders(versionControl, projectDir) {
    const there = readdirSync(projectDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
        .map((entry) => entry.name)
        .toSorted();
    const ignored = versionControl.ignoredFolders(projectDir, there);
    return there.filter((name) => !ignored.includes(name));
}
/** The folders the map names, by name. */
function namedIn(map) {
    return [...map.matchAll(MAP_LINE)].flatMap(([, name]) => (name === undefined ? [] : [name]));
}
/** The line of a folder setup cannot describe, until someone says what it is for. */
const UNDESCRIBED = "not described yet.";
/** The text setup starts the map with: what it is, and one line per top-level folder there is. */
function firstMap(versionControl, projectDir, { standard }) {
    // A folder outside the standard table gets its purpose from whoever made it.
    const lines = topFolders(versionControl, projectDir).map((name) => `- \`${name}/\`: ${standard[name] ?? UNDESCRIBED}`);
    return ["The map of this project: one line per top-level folder, saying what it is for. A new top-level folder gets its line in the same change.", "", ...lines, ""].join("\n");
}
/** In the rules file, where the place of the map goes. */
const MAP_MARK = "{map}";
/** Where this project's map is: with its documents, or in its README while the harness keeps none there. */
function placeOf(context, { title, documents }) {
    const { harness, wiring, items } = context;
    return items.has(documents) ? inWorkState(wiring.workState, wiring.toolSource(harness.sharedDir), commandOf(context), title) : inReadme;
}
/**
 * That the project keeps its map, as one more thing setup keeps right and the check command reports (decision-138).
 * Setup starts it with a line for each top-level folder there is, and makes no folder.
 */
function mapKept(versionControl, place, options) {
    return (projectDir) => {
        if (place.text(projectDir) !== undefined) {
            return undefined;
        }
        return {
            text: `The project has no map that says what each top-level folder is for. It belongs in ${place.where}.`,
            fix: {
                done: `started the map of the folders, ${place.where}, with a line for each top-level folder`,
                apply: () => {
                    place.start(projectDir, firstMap(versionControl, projectDir, options));
                },
            },
        };
    };
}
/**
 * Keeps the map of the project's folders true (decisions 72 and 138): when the agent finishes and at a commit, every
 * top-level folder has a line in it, and no line names a folder that is gone. Setup starts the map, with the project's
 * documents or, where the harness keeps none, in the README.
 */
export const folderMap = defineCheck({
    name: "folder-map",
    readsFiles: false,
    onlyAt: ["on-finish", "at-commit"],
    options: Options,
    files: ({ rules }) => [rules],
    rulesText: (options, context) => ruleText(context, options.rules).replaceAll(MAP_MARK, placeOf(context, options).where),
    needs: (options, context) => [mapKept(context.wiring.versionControl, placeOf(context, options), options)],
    work(event, options, context) {
        const { versionControl } = context.wiring;
        const place = placeOf(context, options);
        const map = place.text(event.projectDir);
        if (map === undefined) {
            return {
                answer: stopOrTell(event.moment, { text: `The project has no map of its folders. It belongs in ${place.where}. Run ${SETUP_AS_TYPED} to start it.` }),
                rules: ["map-missing"],
                facts: {},
            };
        }
        const named = namedIn(map);
        const folders = topFolders(versionControl, event.projectDir);
        const unnamed = folders.filter((name) => !named.includes(name));
        const absent = named.filter((name) => !folders.includes(name));
        // A line for a folder kept out of version control may stay, whether this copy of the project has the folder or not.
        const ignored = versionControl.ignoredFolders(event.projectDir, absent);
        const gone = absent.filter((name) => !ignored.includes(name));
        if (unnamed.length === 0 && gone.length === 0) {
            return allowed({ folders: folders.length });
        }
        const wrong = [
            ...(unnamed.length === 0 ? [] : [`no line for ${unnamed.map((name) => `${name}/`).join(", ")}`]),
            ...(gone.length === 0 ? [] : [`a line for ${gone.map((name) => `${name}/`).join(", ")}, which no longer exists`]),
        ];
        const text = `The map of the folders, ${place.where}, is out of date: ${wrong.join("; ")}. Give each top-level folder one line in the form "- \`name/\`: what it is for", and take out the lines of folders that are gone, ${place.change}.`;
        return { answer: stopOrTell(event.moment, { text }), rules: ["map-out-of-date"], facts: { unnamed: unnamed.length, gone: gone.length } };
    },
});
