/** Lines to plant faults in: those of the stretches, or the whole file when it names none. */
export interface Target {
    file: string;
    lines: readonly (readonly [number, number])[] | undefined;
}
/** A fault a program planted, the text it changed and what it made of it, and whether every test passed with it. */
interface Planted {
    file: string;
    line: number;
    was: string;
    /** Null when the program does not say. */
    became: string | null;
    missed: boolean;
}
/** A program for mutation testing: how it is told where to plant faults, and how its outcome is read. A new one is its file and one line in the check. */
export interface MutationProgram {
    /** The arguments that hand it the lines, after the project's own words for it. */
    handed(targets: readonly Target[]): string[];
    /** What it prints when it stops because no test reaches any of the files, so that it plants nothing and leaves no report. */
    noTests: string;
    /** Where it writes its report, from the folder it runs in. */
    report: string;
    /** The faults in its report. */
    read(report: unknown): Planted[];
}
export {};
