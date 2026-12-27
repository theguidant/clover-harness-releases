export type Read<T> = {
    kind: "loading";
} | {
    kind: "failed";
    message: string;
} | {
    kind: "ready";
    value: T;
};
/**
 * One read of the harness that is done again whenever what it shows may have changed. Only one runs at a time: asked
 * again meanwhile, it runs once more after it. What was read stays on screen when a later read fails.
 */
export declare class Reading<T> {
    #private;
    state: Read<T>;
    /** `restMs` is how long a read rests before the next one, for a large one whose records change all the time. */
    constructor(read: () => Promise<T>, restMs?: number);
    /** What was read last. Nothing before the first read is done, or when it failed. */
    get value(): T | undefined;
    reread(): Promise<void>;
}
