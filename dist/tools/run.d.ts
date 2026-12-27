/** What to do when a tool's program did not answer or did not finish. Said the same way wherever that happens. */
export declare const TRY_AGAIN = "Try again; if it happens again, run `sh .harness/harness.sh setup`.";
/** What a program printed and how it ended. */
export interface Ran {
    status: number | null;
    /** The signal that stopped it, when one did. */
    signal: NodeJS.Signals | null;
    stdout: string;
    stderr: string;
}
/**
 * Starts a program with only the variables handed in and a time limit, and waits for it to end.
 * It runs in the given folder, or in this process's own when none is given. It reads the input handed in, or none.
 */
export type RunProgram = (program: string, args: readonly string[], env: Readonly<Record<string, string>>, timeLimitMs: number, cwd?: string, input?: string) => Ran;
/** A program that could not be run to its end: it did not start, did not finish within its time limit, or printed more than the harness takes in. */
export declare class ProgramFault extends Error {
    /** True when the program printed more than the harness takes in. */
    readonly tooMuch: boolean;
    /** True when the program did not finish within its time limit. */
    readonly tooLong: boolean;
    constructor(message: string, options?: ErrorOptions & {
        tooMuch?: boolean;
        tooLong?: boolean;
    });
}
/** How a program ended, for a message when it printed nothing: "ended with exit status 2", or "was stopped by signal SIGKILL". */
export declare function endingOf(run: Ran): string;
/** What a program said, for a message: its error output, or what it printed when that is empty, or that it said nothing and how it ended. */
export declare function saidBy(who: string, run: Ran): string;
/** Fetches what an address serves into a file. Throws when it cannot. */
export type Download = (url: string, file: string) => void;
/** The variables of an environment that have a value. */
export declare function variablesOf(env: NodeJS.ProcessEnv): Record<string, string>;
/**
 * The variables for a tool that is itself a Node program: the folder of the given Node comes first on its PATH. Such a
 * tool starts `node` by name, so it runs on the harness's Node whatever node the machine has, or none.
 */
export declare function withNodeFirst(env: NodeJS.ProcessEnv, nodeFile: string): Record<string, string>;
/**
 * The variables of an environment without a program's own, named by what they start with.
 * By its own variables a person's environment could change what the program does for the harness.
 */
export declare function withoutVariablesOf(env: Readonly<Record<string, string>>, prefix: string): Record<string, string>;
export declare const runProgram: RunProgram;
/**
 * Runs a program that starts others, such as one that runs tests in several processes at once. Past the time limit all of
 * them are stopped, where `runProgram` stops only the program itself and leaves the others running. Windows has no such
 * groups, so there it is as `runProgram`.
 */
export declare const runGroup: RunProgram;
/**
 * A download that starts the second process through the given runner. The process gets the person's variables, and
 * Node is told to use the proxy they name (HTTPS_PROXY and the like): Node's fetch does not on its own (Node 22.21 and later).
 */
export declare function downloadWith(run: RunProgram): Download;
export declare const downloadFile: Download;
