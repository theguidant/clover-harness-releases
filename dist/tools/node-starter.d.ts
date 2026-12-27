import type { ProgramPin } from "../contracts/tool-pin.js";
/**
 * mise's own starter for the pinned mise, in a version's program folder: the script `mise generate install-script` writes.
 * It has the name of mise's program, since mise reads the name it was started by.
 */
export declare const MISE_STARTER = "starters/mise";
/**
 * The script, kept in a version's program folder, that puts the Node the harness runs on into the shared folder on a
 * machine that has neither mise nor that Node. It runs before the harness program can, so it is a shell script. It
 * sets the variables the harness runs mise with, from the same list, and has mise install the Node on the harness's
 * tool list. A mise that is not there is fetched first by mise's own starter, to a place of this run's own, and put
 * where the harness keeps it in one step, so two fetches at once never write the same file.
 */
export declare function nodeStarter(pin: ProgramPin): string;
