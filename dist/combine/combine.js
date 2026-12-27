import { PROJECT_LAYER } from "../contracts/catalog.js";
import { alwaysOnRefusal } from "../contracts/question.js";
/**
 * What is wrong with each of the project's items that has the name of an item of the catalog, on or not: a name always
 * means one thing. Empty when none has. A newer harness can bring this about in a project whose checks were fine before.
 */
export function nameClashes(catalog, projectItems) {
    return projectItems
        .filter((item) => catalog.items.has(item.name))
        .map((item) => `The project's own check "${item.name}" has the name of an item of the harness's. Give it another name.`);
}
/** What a project's answers switch off. */
export function switchedOff({ featuresOff, checksOff }) {
    return { features: featuresOff, items: checksOff };
}
/** Whether an item of the catalog is off: it was switched off, its feature was, or an item it cannot do without is off. */
export function isOff(name, catalog, off) {
    const item = catalog.items.get(name);
    if (item === undefined) {
        throw new Error(`The catalog has no item "${name}".`);
    }
    return (off.items.includes(name) ||
        (item.feature !== undefined && off.features.includes(item.feature)) ||
        (item.needs ?? []).some((needed) => isOff(needed, catalog, off)));
}
/** Whether the checks a project adds itself run: not while the item that stands for them is off. */
export function takesProjectChecks(catalog, off) {
    return ![...catalog.items.values()].some(({ name, projectChecks }) => projectChecks === true && isOff(name, catalog, off));
}
/**
 * The items that are on for a project: those of the catalog, each with the activity that switched it on first,
 * then those the project added itself, as they are. A project's item may not have the name of an item of the catalog.
 * What the project switched off is left out; an item that belongs to no feature can't be.
 */
export function combine(activities, catalog, projectItems, off) {
    const kept = off.items.find((name) => catalog.items.has(name) && catalog.items.get(name)?.feature === undefined);
    if (kept !== undefined) {
        throw new Error(alwaysOnRefusal(kept));
    }
    const combined = new Map();
    for (const activity of activities) {
        if (activity === PROJECT_LAYER) {
            throw new Error(`No bundle may be named "${PROJECT_LAYER}": that is the layer of the checks a project adds itself.`);
        }
        const template = catalog.templates.get(activity);
        if (template === undefined) {
            throw new Error(`The catalog has no activity "${activity}".`);
        }
        for (const name of template.items) {
            const item = catalog.items.get(name);
            if (item === undefined) {
                throw new Error(`The activity "${activity}" lists "${name}", which the catalog does not have.`);
            }
            if (!combined.has(name) && !isOff(name, catalog, off)) {
                const files = item.files === undefined ? {} : { files: item.files };
                const guards = item.guards === undefined ? {} : { guards: item.guards };
                const strict = item.evenInSetupMode === undefined ? {} : { evenInSetupMode: item.evenInSetupMode };
                const whole = item.wholeProject === undefined ? {} : { wholeProject: item.wholeProject };
                const anywhere = item.anywhere === undefined ? {} : { anywhere: item.anywhere };
                combined.set(name, { name, moments: item.moments, ...files, ...guards, ...strict, ...whole, ...anywhere, run: item.run, layer: activity });
            }
        }
    }
    const clashes = nameClashes(catalog, projectItems);
    if (clashes.length > 0) {
        throw new Error(clashes.join("\n"));
    }
    return [...combined.values(), ...(takesProjectChecks(catalog, off) ? projectItems : [])];
}
