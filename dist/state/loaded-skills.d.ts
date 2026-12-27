/** Notes that an agent loaded a skill. A note is also when those that are a week old go. */
export declare function noteLoaded(projectDir: string, session: string, subAgent: string | undefined, skill: string): void;
/** Whether an agent loaded a skill in this session. */
export declare function hasLoaded(projectDir: string, session: string, subAgent: string | undefined, skill: string): boolean;
