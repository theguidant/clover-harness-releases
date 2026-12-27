import { existsSync } from "node:fs";
import { join } from "node:path";
import { canBlockAt } from "../contracts/moment.js";
import { placeInside } from "../files/inside.js";
import { fitTo } from "../files/json.js";
import { skillFile } from "../skills/skills.js";
/** Whether a check judges only what one task wrote, so it says nothing of the project as a whole. */
export function judgesOneTask({ onlyAt }) {
    return onlyAt?.every((moment) => moment === "before-done") === true;
}
/** The fact in a check's result that says it was not run, because it passed before on the same files. */
export const PASSED_BEFORE = "passedBefore";
/**
 * What a check answers when it finds something wrong that must not go on:
 * it stops the work at a moment that can stop it, and tells the agent at any other.
 */
export function stopOrTell(moment, told) {
    return canBlockAt(moment) ? { kind: "block", message: told.text } : { kind: "add-text", ...told };
}
/** The full path of a file an item's options name. It must exist, inside the catalog. */
export function catalogFile(context, path) {
    const catalogDir = context.harness.catalogDir;
    const inside = placeInside(catalogDir, join(catalogDir, path));
    if (inside === undefined) {
        throw new Error(`"${path}" is outside the catalog.`);
    }
    const file = join(catalogDir, inside);
    if (!existsSync(file)) {
        throw new Error(`The catalog has no file ${file}`);
    }
    return file;
}
/** What a check answers when it has nothing against what happens, with what it counted. */
export function allowed(facts = {}) {
    return { answer: { kind: "allow" }, rules: [], facts };
}
/**
 * Stops on an event the check does not take: one of a moment it does not run at, or one that names no files for a check
 * that reads files. Setup refuses an item that would lead here, so this is a fault in the harness.
 */
function mustSuit(event, { name, readsFiles, onlyAt }) {
    if (onlyAt !== undefined && !onlyAt.some((moment) => moment === event.moment)) {
        throw new Error(`The "${name}" check runs only at ${onlyAt.join(", ")}, not at "${event.moment}".`);
    }
    if (readsFiles && !("files" in event)) {
        throw new Error(`The "${name}" check reads files, and "${event.moment}" hands it none.`);
    }
}
/** Builds a check from the options it declares and the work it does. The work is handed only events the check takes. */
export function defineCheck(definition) {
    const read = (options) => fitTo(options, definition.options, `The options of the "${definition.name}" check`);
    const skills = definition.skills?.bind(definition);
    const needs = definition.needs?.bind(definition);
    const rulesFiles = definition.rulesFiles?.bind(definition);
    const rulesText = definition.rulesText?.bind(definition);
    const faults = definition.faults?.bind(definition);
    const onWholeProject = definition.onWholeProject?.bind(definition);
    return {
        name: definition.name,
        readsFiles: definition.readsFiles,
        long: definition.long,
        everyTry: definition.everyTry,
        onlyAt: definition.onlyAt,
        validate: (options, context) => {
            const named = read(options);
            for (const path of [...definition.files(named), ...(skills?.(named) ?? []).map(skillFile)]) {
                catalogFile(context, path);
            }
        },
        skills: skills === undefined ? undefined : (options) => skills(read(options)),
        needs: needs === undefined ? undefined : (options, context) => needs(read(options), context),
        rulesFiles: rulesFiles === undefined ? undefined : (options) => rulesFiles(read(options)),
        rulesText: rulesText === undefined ? undefined : (options, context) => rulesText(read(options), context),
        judgesBy: definition.judgesBy,
        onWholeProject: onWholeProject === undefined ? undefined : (options, moment) => onWholeProject(read(options), moment),
        faults: faults === undefined ? undefined : (projectDir, files, options, context) => faults(projectDir, files, read(options), context),
        run: (event, options, context) => {
            mustSuit(event, definition);
            return definition.work(event, read(options), context);
        },
    };
}
/** The full path of a tool's program, from the harness's tool source. Unusable, with the way to put it right, when it is not installed. */
export function toolProgram(context, tool) {
    return context.wiring.toolSource(context.harness.sharedDir).programOf(tool);
}
