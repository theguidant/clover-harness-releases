import { type Check } from "./check.js";
import type { SecretScanner } from "./secret-scanner.js";
/**
 * Scans the files it is handed for passwords, keys and tokens, with the given scanner. Blocks with one entry per find.
 * A false find is let through only by an entry of the let-through file in the project's root, each with its reason above it.
 * That file counts only as git's index holds it, so every let-through is committed and seen.
 */
export declare function secretScan(scanner: SecretScanner): Check;
