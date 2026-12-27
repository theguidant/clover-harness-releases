/**
 * After an edit, at the finish and at a commit, asks the tool the project keeps its work in what it finds wrong: its own health check, and each of its
 * files in the commit that it cannot read. Either stops the work, in the tool's own words. A file broken by hand or
 * by a shell command is caught here, whatever changed it (decisions 129 and 130).
 * Once the files can be read, each task among them must carry the label of one of the project's areas (decision-127).
 */
export declare const workStateFiles: import("./check.js").Check;
