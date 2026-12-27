import { type Command, type HereDoc, type Redirection, type Statement } from "unbash";
/** Programs that never run a file they are handed as shell text. */
export declare const NO_SHELL: Set<string>;
/** One command of a statement, and whether another one reads its output or gives it its input. */
export interface Placed {
    command: Command;
    piped: boolean;
}
/** The commands a statement joins with `|`, `&&` and `||`; undefined when it holds anything else, such as a loop. */
export declare function commandsOf(statement: Statement): Placed[] | undefined;
/** The words a command hands its program; an assignment among them counts as written. */
export declare function argumentsOf(command: Command): string[];
export declare function isHereDoc(redirect: Redirection): redirect is HereDoc;
/** The files `cat` or `tee` writes its input to; undefined when it does anything else with it. */
export declare function filesWritten(command: Command): string[] | undefined;
/** The text without the given parts of it, which are in order. */
export declare function without(text: string, from: number, to: number, parts: readonly {
    pos: number;
    end: number;
}[]): string;
/** The texts within a command that no shell reads, in order. None for a command that cannot be read. */
export declare function noShellTexts(text: string): HereDoc["body"][];
