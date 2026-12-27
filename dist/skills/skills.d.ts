/** A set of instructions an agent loads when a job calls for it: its files as text, each by its place in the skill's folder. */
export interface Skill {
    name: string;
    files: {
        path: string;
        text: string;
    }[];
}
/** A skill's main file, by its place in the catalog, with forward slashes. */
export declare function skillFile(name: string): string;
/**
 * A skill of the catalog with every file of its folder, in one fixed order.
 * A file whose name starts with a dot is left out: such a file is the system's or an editor's, never the skill's.
 * So is a link, which is not a file of the folder. A file that is not text is refused: setup keeps a file by its text.
 */
export declare function readSkill(catalogDir: string, name: string): Skill;
