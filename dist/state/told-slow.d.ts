/** Notes which checks are slow now, and gives those the session was not told of. One that got fast again leaves the note, so it is told anew. */
export declare function newlySlow(projectDir: string, session: string, slow: readonly string[]): string[];
