/** Where a version of the harness is fetched from when it is not on a machine. */
export interface Release {
    /** The repository the released versions are in, by an address git reads. */
    source: string;
    /** The tag of the version there. */
    tag: string;
    /** The commit the tag stood on when the project was set up. A tag that stands elsewhere is not used. */
    commit: string;
}
/** The branch the released versions are on, in the harness's own repository: the built program only, one commit a version. */
export declare const RELEASES_BRANCH = "releases";
/** The tag of a version's source, as `npm version` cuts it. */
export declare function sourceTag(version: string): string;
/** The tag of a version as it is released, built. The source of the same version has a tag of its own beside it. */
export declare function releaseTag(version: string): string;
/** Where the harness program a project is set up with is found. */
export type ProgramPlace = 
/** In the shared folder of the user, in the folder of its version. So it is for every project but the harness's own. */
{
    kind: "shared";
    version: string;
    /** The version of the Node it runs on, kept in the same shared folder. */
    node: string;
    /** Where the version is fetched from. None for a version that was put on the machine by hand. */
    release?: Release;
}
/** Inside the project, by its path from the project's folder with forward slashes. The project is the harness itself. */
 | {
    kind: "project";
    path: string;
};
/** A place in the shared folder of the user. */
export type SharedPlace = Extract<ProgramPlace, {
    kind: "shared";
}>;
/** The program inside the folder of a version: the same place as in the harness's own package. */
export declare const PROGRAM = "dist/cli.js";
/** The folder one version of the harness is kept in on a machine. */
export declare function versionDir(sharedDir: string, version: string): string;
/** The program of one version as it is kept on a machine. */
export declare function keptProgram(sharedDir: string, version: string): string;
/** The folder under the shared folder where the harness's tool installer keeps what it installs. */
export declare const TOOLS_DATA = "data";
/** The Node of one version as the harness keeps it on a machine for itself. */
export declare function keptNode(sharedDir: string, version: string): string;
/** The folder inside a version's program folder that holds the scripts which fetch what the version runs on. */
export declare const STARTERS_DIR = "starters";
/** The script in a version's program folder that puts the harness's own Node on a machine. It is handed the shared folder. */
export declare const NODE_STARTER = "starters/node.sh";
/** One thing a script may find missing, with the shell test that is true when it is. */
interface Missing {
    /** A node program to run on, or the harness program with what it runs on. */
    what: "node" | "program";
    when: string;
}
/** How a shell script finds the program and the Node that runs it. */
export interface InScript {
    /** Lines to run before the program is named. */
    first: readonly string[];
    /** The Node that runs the program, as the shell then reads it. */
    node: string;
    /** The program as the shell then reads it. */
    program: string;
    /** What may be missing, in the order to look. */
    missing: readonly Missing[];
    /** The folder of the version in the shared folder, as the shell then reads it. None in the harness's own repository. */
    versionDir?: string;
}
/** How a shell script finds a version that is kept in the shared folder. */
export interface KeptInScript extends InScript {
    versionDir: string;
    /** The folder that holds one folder per version, as the shell then reads it. */
    versionsDir: string;
}
/** The lines by which a script finds a version in the shared folder, with the harness's own Node. */
export declare function keptInScript(place: SharedPlace): KeptInScript;
/**
 * The lines by which a script finds the program at a place. `projectDir` is the project's folder as the script reads
 * it; a script that runs in that folder gives none.
 */
export declare function inScript(place: ProgramPlace, projectDir?: string): InScript;
/** What is missing when the program, or the harness's own Node, is not at its place, as the middle of a sentence. */
export declare function notThere(place: ProgramPlace): string;
export {};
