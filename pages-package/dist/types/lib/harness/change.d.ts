/** The words for how a change went. */
export interface ChangeWords {
    done: string;
    /** The harness answered with a no. */
    refused: string;
    /** The change never got an answer. The same words as a refusal when nothing is given. */
    unanswered?: string;
}
/** Keeps a dialog or a panel open when the person clicks a message that lies over it, such as the Copy button of an error. */
export declare function keepForMessages(event: PointerEvent): void;
/** Puts text on the clipboard and says how it went. */
export declare function copy(text: string, { done, failed, about }: {
    done: string;
    failed: string;
    about?: string;
}): Promise<void>;
/** Shows the error of a change that failed. */
export declare function changeFailed(error: unknown, { refused, unanswered }: Omit<ChangeWords, "done">): void;
/** Makes a change and says how it went. Gives whether it was made. */
export declare function change(send: () => Promise<unknown>, words: ChangeWords): Promise<boolean>;
