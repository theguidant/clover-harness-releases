/** What a reader of commands made of one: let through, or refused for the reason it gives; `unread` when the reason is that it could not read it. */
export type Judged = {
    refused: false;
} | {
    refused: true;
    why: string;
    unread: boolean;
};
/** A tool that reads a shell command for ways around git's checks. */
export interface CommandJudge {
    /** The tool's name on the harness's tool list. */
    tool: string;
    judge(program: string, command: string, projectDir: string): Judged;
}
