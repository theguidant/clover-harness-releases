import { readFileSync } from "node:fs";
import { TextDecoder } from "node:util";
import { basename, join, relative, sep } from "node:path";
import { filesUnder } from "../files/folder.js";
/** The folder of the catalog that holds the skills: one folder per skill, named as the skill. */
const SKILLS_DIR = "skills";
/** The file every skill has, which an agent reads when it loads the skill. */
const MAIN_FILE = "SKILL.md";
/** A skill's main file, by its place in the catalog, with forward slashes. */
export function skillFile(name) {
    return `${SKILLS_DIR}/${name}/${MAIN_FILE}`;
}
/** Reads bytes as text, and throws on bytes that are no text. */
const asText = new TextDecoder("utf-8", { fatal: true });
/**
 * A skill of the catalog with every file of its folder, in one fixed order.
 * A file whose name starts with a dot is left out: such a file is the system's or an editor's, never the skill's.
 * So is a link, which is not a file of the folder. A file that is not text is refused: setup keeps a file by its text.
 */
export function readSkill(catalogDir, name) {
    const dir = join(catalogDir, SKILLS_DIR, name);
    const files = filesUnder(dir)
        .filter((file) => !basename(file).startsWith("."))
        .map((file) => {
        const path = relative(dir, file).split(sep).join("/");
        try {
            return { path, text: asText.decode(readFileSync(file)) };
        }
        catch (error) {
            throw new Error(`The skill "${name}" has a file that is not text: ${path}`, { cause: error });
        }
    });
    return { name, files };
}
