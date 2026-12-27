/** Whether a plain file is at a path: no folder, no link, and nothing that is not there. */
export declare function isPlainFile(path: string): boolean;
/** Every file under a folder, at any depth, by its full path, in one fixed order. */
export declare function filesUnder(dir: string): string[];
