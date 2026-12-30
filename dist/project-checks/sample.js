import { existsSync } from "node:fs";
import { join, posix } from "node:path";
import { Document, isScalar, visit } from "yaml";
import * as z from "zod";
import { readTextIfThere } from "../files/json.js";
import { fitsPatterns } from "../files/patterns.js";
import { PROJECT_CHECKS_PATH } from "./project-checks.js";
/** The parts of a package's own description that name what it uses. The rest of the file is its own affair. */
const Package = z.looseObject({ dependencies: z.record(z.string(), z.unknown()).optional(), devDependencies: z.record(z.string(), z.unknown()).optional() });
const PACKAGE_FILE = "package.json";
const TOP = ".";
function partsOf({ projectDir, files }) {
    return files
        .filter((file) => posix.basename(file) === PACKAGE_FILE)
        .flatMap((file) => {
        const text = readTextIfThere(join(projectDir, file), file);
        const read = Package.safeParse(text === undefined ? undefined : asJson(text));
        return read.success ? [{ folder: posix.dirname(file), packages: new Set(Object.keys({ ...read.data.dependencies, ...read.data.devDependencies })) }] : [];
    });
}
/** A text as JSON, or nothing when it is none: a broken package.json is no part a check can be written for. */
function asJson(text) {
    try {
        return JSON.parse(text);
    }
    catch {
        return undefined;
    }
}
/** Whether a file or folder lies in a folder of the project. */
const isIn = (place, folder) => folder === TOP || place === folder || place.startsWith(`${folder}/`);
/** The folders one ready check is for: a part per package.json that names its tool, or the top for a tool told by its files. */
function foldersFor({ found, unless }, source, parts) {
    const folders = found.flatMap((way) => foldersBy(way, source, parts));
    const covered = new Set(parts.filter(({ packages }) => unless !== undefined && packages.has(unless)).map(({ folder }) => folder));
    return [...new Set(folders)].filter((folder) => !covered.has(folder));
}
function foldersBy(way, { projectDir, files }, parts) {
    if ("package" in way) {
        const { file } = way;
        return parts.filter((part) => part.packages.has(way.package) && (file === undefined || files.includes(posix.join(part.folder, file)))).map(({ folder }) => folder);
    }
    const { holding } = way;
    const fits = files.filter((file) => fitsPatterns(file, way.files));
    return fits.some((file) => holding === undefined || readTextIfThere(join(projectDir, file), file)?.includes(holding) === true) ? [TOP] : [];
}
/**
 * The folder whose files a part's check watches: the part itself, or the outermost package around it, since the parts of
 * one workspace use each other's code.
 */
function watched(folder, parts) {
    const around = parts.map((part) => part.folder).filter((other) => other !== TOP && isIn(folder, other));
    return around.sort((a, b) => a.length - b.length)[0] ?? folder;
}
/** The folder an example's file goes in: where the part's first test lies, or its code. */
function placesIn(folder, { projectDir, files, languages }, check, parts) {
    // A part further in has tests of its own, which this part's tool may leave alone.
    const deeper = parts.map((part) => part.folder).filter((other) => other !== folder && isIn(other, folder));
    const inside = files.filter((file) => isIn(file, folder) && !deeper.some((other) => isIn(file, other)) && fitsPatterns(posix.relative(folder, file), check.files));
    const source = existsSync(join(projectDir, folder, "src")) ? "src" : TOP;
    const test = inside.find((file) => languages.some(({ tests }) => fitsPatterns(file, tests)));
    const tests = test === undefined ? source : posix.relative(folder, posix.dirname(test));
    return (path) => posix.join(folder, path.replace("{source}", source).replace("{tests}", tests));
}
/** The folders of installed packages a check in a folder can reach, the nearest first. Git holds none of them, so an example links to them. */
function installedFor(folder, projectDir) {
    const upwards = folder === TOP ? [TOP] : [...folder.split("/").map((_part, index, all) => all.slice(0, all.length - index).join("/")), TOP];
    return upwards.map((place) => posix.join(place, "node_modules")).filter((place) => existsSync(join(projectDir, place)));
}
/** A folder as part of a check's name, which holds small letters, digits and dashes. */
const asName = (folder) => (folder === TOP ? "top" : folder.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-"));
/** One ready check as a project's checks file holds it, for one folder. */
function written(check, folder, name, source, parts) {
    const { reason, files, mutation, fileNames, timeLimitSeconds, commands, example } = check;
    // Faults are planted only in the part's own code. Any other check also runs when a part it uses changed.
    const from = mutation === undefined ? watched(folder, parts) : folder;
    const place = placesIn(folder, source, check, parts);
    const linked = check.found.some((way) => "package" in way) ? installedFor(folder, source.projectDir) : [];
    return {
        name,
        reason,
        files: files.map((pattern) => posix.join(from, pattern)),
        ...(mutation === undefined ? {} : { mutation }),
        fileNames,
        ...(folder === TOP ? {} : { folder }),
        timeLimitSeconds,
        commands,
        example: {
            files: Object.fromEntries(Object.entries(example.files).map(([path, text]) => [place(path), text])),
            says: example.says,
            ...(linked.length === 0 ? {} : { linked }),
        },
    };
}
/** The ready-made checks for the tools a project has, one per folder that has the tool, each with that tool. */
export function readyFor(source) {
    const parts = partsOf(source);
    const fitting = source.ready.checks.map((check) => ({ check, folders: foldersFor(check, source, parts) }));
    const replacedIn = (tool) => fitting.filter(({ check }) => check.insteadOf === tool).flatMap(({ folders }) => folders);
    const found = fitting.map(({ check, folders }) => ({ check, folders: folders.filter((folder) => !replacedIn(check.tool).includes(folder)) }));
    // Two tools for one job, such as two type checks, share a name. Where the project has both, each is told by its folder.
    const uses = (name) => found.filter(({ check }) => check.name === name).reduce((sum, { folders }) => sum + folders.length, 0);
    return found.flatMap(({ check, folders }) => {
        const named = (folder) => (uses(check.name) === 1 ? check.name : `${check.name}-${asName(folder)}`);
        return folders.map((folder) => ({ tool: check.tool, earlier: check.earlier, check: written(check, folder, named(folder), source, parts) }));
    });
}
/** What the linters can find in the tests of a project's languages, as lines of comment. */
function testRuleLines({ languages, ready }) {
    const names = new Set(languages.map(({ name }) => name));
    return ready.testRules
        .filter((rules) => rules.languages.some((language) => names.has(language)))
        .flatMap(({ rules, gaps }) => [rules, ...(gaps === undefined ? [] : [gaps])])
        .map((line) => `# ${line}`);
}
/** Data as YAML the way a person writes a checks file: a list of plain values on one line, and nothing by reference. */
function asYaml(data) {
    const document = new Document(data, { aliasDuplicateObjects: false });
    visit(document, {
        Seq: (_key, list) => {
            list.flow = list.items.every(isScalar);
        },
    });
    return document.toString({ lineWidth: 0, flowCollectionPadding: false }).trimEnd();
}
/**
 * A checks file for a project, from the ready-made checks for the tools it has: a start to change, which the project's
 * own scripts and folders may need. Printed as it is; setup writes the checks it chose in a project without the file.
 * A change to the file is taken in when the user says so (decision-96).
 */
export function sampleOf(source, howToTry, chosen) {
    const checks = readyFor(source)
        .map(({ check }) => check)
        .filter(({ name }) => chosen === undefined || chosen.kept.has(name));
    const rules = [...testRuleLines(source), ...(chosen?.leftOut ?? []).map((line) => `# Left out: ${line}`)];
    if (checks.length === 0) {
        return ["No ready-made check fits a tool this project has. A check of its own can run any command: its linter, its type check, its tests.", ...rules].join("\n");
    }
    return [
        `# This project's own checks, for ${PROJECT_CHECKS_PATH}. The harness runs them when an agent finishes and at a commit.`,
        "# Setup takes a change to this file in only once the user accepts it, on the dashboard or with setup --change-checks.",
        `# Change what does not fit, leave out what is not wanted, then try them: ${howToTry}`,
        ...rules,
        asYaml({ checks }),
    ].join("\n");
}
