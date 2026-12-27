/** Notes why a session's agent will stop with failing checks, for its next finish. */
export declare function noteStopping(projectDir: string, session: string, reason: string): void;
/** The reason a session's agent gave, which counts for one finish only. Nothing when it gave none. */
export declare function takeStopping(projectDir: string, session: string): string | undefined;
