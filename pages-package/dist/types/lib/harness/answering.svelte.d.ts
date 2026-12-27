import { type ChangeWords } from "./change.ts";
import type { Harness } from "./client.ts";
type AnswerWords = Pick<ChangeWords, "done"> & Partial<ChangeWords>;
/**
 * One answer of the owner to something that waits for them. Once it is saved the records are read again, and what it
 * answered leaves the screen. Until then nothing can be sent twice.
 */
export declare class Answering {
    #private;
    /** The answer that was given. Nothing again when it could not be saved. */
    given: string | undefined;
    give(answer: string, send: (harness: Harness, project: string) => Promise<unknown>, words: AnswerWords): Promise<void>;
}
export {};
