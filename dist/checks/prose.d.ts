import { type Check } from "./check.js";
import type { ProseLinter } from "./prose-linter.js";
/** Reads a finished reply against wording rules, with the given linter. Blocks with one line per rule that fired. */
export declare function prose(linter: ProseLinter): Check;
