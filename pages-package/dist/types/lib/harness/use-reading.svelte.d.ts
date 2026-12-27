import type { Harness } from "./client.ts";
import { Reading } from "./reading.svelte.ts";
import type { ChangedPart } from "./types.ts";
interface Following {
    /** The parts of the project whose change shows in what is read. */
    parts: readonly ChangedPart[];
    /** How often it is read again without a change, for what the harness is not told of, such as a program's output. */
    everyMs?: number;
    /** How long it rests between two reads, for a large one whose records change all the time. */
    restMs?: number;
}
/** Reads now, and again whenever the project at a folder changed in one of the parts, for as long as the component around it is shown. */
export declare function followProject(reading: Reading<unknown>, dir: () => string, { parts, everyMs }: Omit<Following, "restMs">): void;
/** A read of the project in scope that only one part of the page needs, for as long as that part is shown. */
export declare function useReading<T>(read: (harness: Harness, project: string) => Promise<T>, { restMs, ...following }: Following): Reading<T>;
export {};
