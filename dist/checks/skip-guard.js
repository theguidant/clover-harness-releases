import * as z from "zod";
import { allowed, defineCheck, toolProgram } from "./check.js";
import { runnableTexts } from "../files/runnable-texts.js";
import { scriptsRun } from "../files/scripts-run.js";
/** What the agent is told to do instead. */
const INSTEAD = "The checks at a commit may not be skipped in this project. Commit without skipping them, and fix what they find.";
/** A git command on one line that commits or pushes, written for a shell or as a program's list of words. */
const COMMITS_OR_PUSHES = /\bgit\b.*\b(commit|push)\b/;
/** The flag that skips git's hooks, and the places that say which hooks run. */
const HOOK_SETTINGS = /no-verify|hookspath|git_config|\.git(config)?\b|lefthook/i;
/** True when a text mentions something that could get round git's checks. A line that goes on after a backslash counts as one line. */
function couldSkip(text) {
    const lines = text.replaceAll("\\\n", " ");
    return COMMITS_OR_PUSHES.test(lines) || HOOK_SETTINGS.test(lines);
}
/**
 * Refuses a shell command that would get round git's checks at a commit, such as `git commit --no-verify`,
 * as the given tool reads it: the command itself, then each shell script it names, before any of it runs.
 * The tool only gets what can run something, so a file or a message that mentions the flag is let through.
 * A text the tool cannot read is refused only when it mentions a commit, a push or git's hook settings.
 */
export function skipGuard(judge) {
    return defineCheck({
        name: "skip-guard",
        onlyAt: ["before-action"],
        readsFiles: false,
        options: z.strictObject({}),
        files: () => [],
        work(event, _options, context) {
            if (event.action.kind !== "run-command") {
                return allowed();
            }
            const { command } = event.action;
            const program = toolProgram(context, judge.tool);
            // The command itself has no name; a script it runs is named, so the agent knows where to look.
            const texts = [{ text: command }, ...scriptsRun(command, event.projectDir)];
            for (const { name, text } of texts) {
                for (const runnable of runnableTexts(text)) {
                    const judged = judge.judge(program, runnable, event.projectDir);
                    if (judged.refused && (!judged.unread || couldSkip(runnable))) {
                        const why = name === undefined ? judged.why : `In ${name}: ${judged.why}`;
                        return { answer: { kind: "block", message: `${why}\n${INSTEAD}` }, rules: ["skip-checks"], facts: {} };
                    }
                }
            }
            return allowed();
        },
    });
}
