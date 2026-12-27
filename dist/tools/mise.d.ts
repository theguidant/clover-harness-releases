import { Platform, ProgramPin } from "../contracts/tool-pin.js";
import { type Download, type RunProgram } from "./run.js";
import type { ToolSource } from "./tool-source.js";
/** The pin of mise itself. */
export declare const PIN_FILE: string;
/** What the mise source works with. Handed in, so tests never start a program or reach the network. */
export interface MiseOptions {
    /** The shared folder the harness owns: mise itself, and everything mise keeps. */
    folder: string;
    /** The folder of the tool list and its lock file. */
    listDir: string;
    pin: ProgramPin;
    platform: Platform;
    /** The environment the harness runs in. The person's own mise variables are dropped from it. */
    env: Readonly<Record<string, string>>;
    run: RunProgram;
    download: Download;
}
/** The platform as mise names it, for the systems the lock file covers. */
export declare function platformOf(system: NodeJS.Platform, arch: string): Platform;
/** The name of mise's program. mise reads the name it was started by, and takes any other for a tool's. */
export declare const PROGRAM_NAME = "mise";
/** What mise's own variables start with. By one a person's environment could change what mise does for the harness. */
export declare const OWN_PREFIX = "MISE_";
/** Where the pinned mise is kept under the shared folder: under its version, so two harness versions can keep theirs side by side. */
export declare function programParts(pin: Pick<ProgramPin, "version">): string[];
export declare function programFile({ folder, pin }: Pick<MiseOptions, "folder" | "pin">): string;
/**
 * Every folder mise and the programs it starts keep things in: the variable that names it, then its place under the
 * shared folder. The script that fetches Node before the harness can run is written from this list too.
 */
export declare const KEPT_IN_FOLDER: readonly (readonly [name: string, ...parts: string[]])[];
/** How mise is told to install what the list names, checked against the lock file. Quiet leaves out the progress lines, so a refusal shows only what mise says went wrong. */
export declare const INSTALL_ARGS: readonly ["install", "--locked", "--quiet"];
/**
 * The variables mise runs with: none of the person's own mise variables, every folder mise keeps inside the shared folder,
 * the shipped list trusted, no config read from the folders above it (such as the project's own `mise.toml`), and no prompts.
 * Its home folder is in the shared folder too, so nothing mise or the programs it starts keep lands in the person's own.
 */
export declare function miseEnvironment({ folder, listDir, env }: Pick<MiseOptions, "folder" | "listDir" | "env">): Record<string, string>;
/** The tool source that installs through mise, in locked mode, from the list and lock file shipped in the harness. */
export declare function miseSource(options: MiseOptions): ToolSource;
/**
 * mise's own install script for the pinned mise, as the pinned mise writes it: a script that downloads that one
 * version for the system it runs on and compares the download with a checksum it holds. A release carries it, so
 * a machine with nothing gets the same mise the harness pins. For the harness's developers, at a release.
 */
export declare function miseStarter(options: MiseOptions): string;
/** Writes the lock file again from the tool list, for every platform the list names. For the harness's developers, after the list changes. */
export declare function lockTools(options: MiseOptions): void;
/** The mise source as installed: the shipped list and pin, this system, real programs and downloads. */
export declare function installedMise(folder: string): MiseOptions;
/** The mise source as installed, in the shared folder of the user who runs the harness. */
export declare function usersMise(): MiseOptions;
