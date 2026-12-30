import { type ProgramPlace } from "./place.js";
export declare function indented(lines: readonly string[]): string[];
interface StartScript {
    /** What the script is for, as lines of a comment. */
    purpose: readonly string[];
    /** Lines that come before the script looks for what it needs, such as the ones that find the program. */
    first: readonly string[];
    /** What may be missing, in the order to look: the shell test that finds it so, and what the script then does. That must end the script. */
    missing: readonly {
        when: string;
        then: readonly string[];
    }[];
    /** What it does when nothing is missing. */
    start: readonly string[];
}
/**
 * A script that starts the harness program, and does something else when what it needs is missing. It needs nothing
 * but a shell, so it also runs on a machine and in a copy of a project that the harness program has not reached yet.
 */
export declare function startScript({ purpose, first, missing, start }: StartScript): string;
/**
 * The script that starts the harness for a project, relative to the project. It is committed with the project, so
 * every copy has it. A person starts the harness through it, and so do the checks at a commit.
 */
export declare const START_SCRIPT = ".harness/harness.sh";
/** The harness as a command started in the project's folder. */
export declare const startCommand: string;
/** The setup command as a message names it to a person, who types it in the project's folder. */
/** How a checks file is printed for a project, how the one it has is tried, and how the user takes it in, as they are typed. */
export declare const SAMPLE_AS_TYPED = "`sh .harness/harness.sh checks sample`";
export declare const TRY_AS_TYPED = "`sh .harness/harness.sh checks try`";
/** How an agent says why it changed the checks file, for the user who accepts the change on the dashboard (TASK-131). */
export declare const PROPOSE_AS_TYPED = "`sh .harness/harness.sh checks propose \"<why>\"`";
export declare const SETUP_AS_TYPED = "`sh .harness/harness.sh setup`";
/** The command that adds the user's rules for every project that this project lacks, as an agent types it (TASK-99). */
export declare const RULES_SYNC_AS_TYPED = "`sh .harness/harness.sh rules sync`";
/** The command that shows the setup mode, as a message names it. */
export declare const SETUP_MODE_AS_TYPED = "`sh .harness/harness.sh setup-mode`";
/** The checks report as a message names it, typed in the project's folder. */
export declare const CHECKS_REPORT_AS_TYPED = "`sh .harness/harness.sh checks report`";
/** The command that marks a task of the user done, as a message names it. */
export declare const finishTaskAsTyped: (task: string) => string;
/**
 * Lines that set a variable to a folder found from the script's own, wherever the script is started from: that
 * folder itself, or the one above it. They use the shell alone and no other program.
 */
export declare function folderFromScript(variable: string, step: "" | "/.."): string[];
/** Lines that say one sentence to whoever started the script and end it as a failure. The words after the text are added to it. */
export declare function refuse(text: string, ...added: readonly string[]): string[];
/**
 * The script that starts the harness program a project is set up with. A version that is not on the machine is
 * fetched first, with the Node it runs on, when the place names where from. What cannot be put right is said in one
 * sentence, and nothing is started, so whoever called it reads what is wrong and no stack trace.
 */
export declare function harnessScript(place: ProgramPlace): string;
/** How an agent runs the checks that wait until a task is about to be marked Done. */
export declare function beforeDoneAsTyped(task: string): string;
export {};
