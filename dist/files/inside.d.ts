/** A file's path from a folder, or nothing when the file lies outside that folder. */
export declare function placeInside(dir: string, file: string): string | undefined;
/** Whether two paths name one file or folder: as they are written, or with every link followed when both are there. */
export declare function sameFile(one: string, other: string): boolean;
/**
 * A file's place in a project, with forward slashes, whatever name of the folder its path goes by.
 * Nothing when the file is not there, or lies outside the project.
 */
export declare function placeInProject(projectDir: string, file: string): string | undefined;
/**
 * The place in a project of a file about to be written, with forward slashes, whatever name of the folder its path goes by.
 * The file need not be there yet. Nothing when it lies outside the project.
 */
export declare function placeInProjectToBe(projectDir: string, file: string): string | undefined;
