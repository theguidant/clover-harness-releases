import type { Condition } from "../conditions/condition.js";
/**
 * The project's package file may not name the harness as a package. Version 0.1 was added to a project that way, and
 * an install of that package runs its setup, which would write the files of that version again. The line is the
 * project's, so setup does not remove it: it stops and names the command that does.
 */
export declare const notNamedAsPackage: Condition;
