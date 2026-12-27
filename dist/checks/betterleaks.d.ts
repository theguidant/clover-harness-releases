import { type RunProgram } from "../tools/run.js";
import type { SecretScanner } from "./secret-scanner.js";
/**
 * Betterleaks as the secret scanner. `env` is the environment the harness runs in; the tool gets it without its own variables.
 * A long list of files goes to the tool in parts, and every part is read.
 */
export declare function betterleaks(run: RunProgram, env: NodeJS.ProcessEnv): SecretScanner;
