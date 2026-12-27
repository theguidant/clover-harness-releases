import { type Check } from "./check.js";
import type { ProseLinter } from "./prose-linter.js";
/** Reads the files it is handed against wording rules, with the given linter. Blocks with one line per file and rule that fired. */
export declare function proseFiles(linter: ProseLinter): Check;
