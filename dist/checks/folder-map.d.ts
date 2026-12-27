/**
 * Keeps the map of the project's folders true (decisions 72 and 138): when the agent finishes and at a commit, every
 * top-level folder has a line in it, and no line names a folder that is gone. Setup starts the map, with the project's
 * documents or, where the harness keeps none, in the README.
 */
export declare const folderMap: import("./check.js").Check;
