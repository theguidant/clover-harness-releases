import type { AskedQuestion } from "../contracts/question.js";
import { type AskedAnswer } from "../questions/questions.js";
import type { Harness } from "../package.js";
import type { Wiring } from "../wiring.js";
/** Everything the command line takes from the outside, so it can be run in a test. */
export interface Io {
    cwd: string;
    /** Reads the harness that is running. Called inside the command, so a failure is reported like any other. */
    harness(): Harness;
    /** Fetches what was sent on the input stream, waiting until all of it has arrived. */
    readStdin(): Promise<string>;
    /** The environment the command runs in: git's, with the index it named, when git's hook started it. */
    env: Readonly<Record<string, string>>;
    /** Asks a person one setup question. Not there when no person can answer: the run is non-interactive. */
    ask: ((question: AskedQuestion, current: AskedAnswer) => Promise<AskedAnswer>) | undefined;
    out(text: string): void;
    err(text: string): void;
}
/**
 * Runs one command and returns its exit code. A failure goes to the error stream, with code 1.
 * The agents and checks are the registered ones unless others are handed in.
 */
export declare function run(args: readonly string[], io: Io, wiring?: Wiring): Promise<number>;
