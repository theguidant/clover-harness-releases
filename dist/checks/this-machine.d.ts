import type { OnThisMachine } from "../contracts/catalog.js";
/**
 * True when a command surely stays on this machine: it names at least one address, each is this machine's, and nothing
 * beside them can name another one, such as a word that is a variable. When in doubt the answer is no (decision-165).
 */
export declare function staysOnThisMachine(words: readonly string[], wholeText: string, { addressOptions, refusedWith }: OnThisMachine): boolean;
