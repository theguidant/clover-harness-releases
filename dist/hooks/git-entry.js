import { readFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { agentIn } from "../agents/agent.js";
import { NeutralEvent } from "../contracts/event.js";
import { canBlockAt, Moment, noSuchMoment, startedBy } from "../contracts/moment.js";
import { messageOf } from "../errors.js";
import { fitTo } from "../files/json.js";
import { requireLock, usableLock } from "../lock/lock.js";
import { notRight } from "../verify/not-right.js";
import { logFailure, logRefusal, runContext, runLogged, runUnlogged } from "./run-item.js";
/** What starts a line git leaves out of a message it keeps: its comment mark, "#" unless the project set another. */
const COMMENT_MARK = "#";
/** The message of the commit, as git will keep it, from the file git named. */
function messageIn(projectDir, messageFile) {
    if (messageFile === undefined) {
        throw new Error("git named no file with the commit's message.");
    }
    const file = isAbsolute(messageFile) ? messageFile : join(projectDir, messageFile);
    return readFileSync(file, "utf8")
        .split("\n")
        .filter((line) => !line.startsWith(COMMENT_MARK))
        .join("\n")
        .trim();
}
/**
 * What a check at a git moment is handed: the message, for the message's moment; the project, the address it goes to and who pushes, for a push;
 * otherwise the staged files that fit its patterns.
 */
function eventAt(moment, input, staged, madeBy) {
    const raw = moment === "commit-message"
        ? { moment, projectDir: input.projectDir, message: messageIn(input.projectDir, input.given) }
        : moment === "at-push"
            ? { moment, projectDir: input.projectDir, to: input.given, madeBy }
            : { moment, projectDir: input.projectDir, files: staged.plain, index: input.index, madeBy };
    return fitTo(raw, NeutralEvent, `The event of "${moment}"`);
}
/** What ends a refusal over files, after the check's own words on how to correct them. */
const STAGE_AGAIN = "Stage what you corrected, then commit again.";
/**
 * git lets anyone skip its hooks, and an agent that sees a commit refused may try to.
 * Every refusal ends with this line. Stopping the attempt itself is the job of the check before an action.
 */
const NO_SKIPPING = "An agent does not skip this check: it puts the cause right, or tells the user.";
function refused(message) {
    return { stdout: "", stderr: `${message}\n${NO_SKIPPING}\n`, exitCode: 1 };
}
/** The moment git names, when it is one git starts. */
function gitMoment(moment) {
    const known = Moment.safeParse(moment);
    if (!known.success) {
        throw new Error(noSuchMoment(moment));
    }
    if (startedBy(known.data) !== "git") {
        throw new Error(`git starts no check at "${moment}".`);
    }
    return known.data;
}
const NONE_STAGED = { plain: [], unreadable: [] };
const PASSED = { stdout: "", stderr: "", exitCode: 0 };
/** What git hears when the project's setup stands in the way of every check. */
function setupWrong(problem, context, projectDir) {
    return refused(notRight([problem], context.harness, projectDir).text);
}
/**
 * What git's hooks call before any check: can the checks run in this project at all?
 * They cannot without a lock to trust, because the lock says which checks are on.
 * Asked once, so a setup that is not right is told once and not by every check.
 */
export function runReady(projectDir, context) {
    const last = usableLock(projectDir);
    return "lock" in last ? PASSED : setupWrong(last.problem, context, projectDir);
}
/** What git hears when a check cannot read files that would be committed. */
function cannotRead(check, files) {
    return [
        `The check "${check}" cannot read these files, which are staged and would be committed:`,
        ...files.map((file) => `- ${file}`),
        "Each one is gone from the folder, or is no plain file there. Put it back as it is staged, or take it out of the commit, then commit again.",
    ].join("\n");
}
/**
 * What git's hooks call in a work folder without the harness, while the project is being brought in line with it: the
 * checks that need nothing of the harness's there, by the lock of the folder that has it. It writes nothing in the folder.
 * With none of them on, it says that nothing was checked.
 */
export function runUnreached({ moment: named, folder, home, index }, context) {
    const moment = gitMoment(named);
    const lock = requireLock(home);
    const items = lock.items.filter((item) => item.anywhere === true && item.moments.includes(moment));
    const refusals = items.flatMap((item) => {
        const staged = item.files === undefined ? NONE_STAGED : context.wiring.versionControl.stagedFiles(folder, item.files, index);
        if (staged.unreadable.length > 0) {
            return [cannotRead(item.name, staged.unreadable)];
        }
        const event = fitTo({ moment, projectDir: folder, files: staged.plain, index }, NeutralEvent, `The event of "${moment}"`);
        const { answer } = runUnlogged(item, event, runContext(context, lock)).result;
        return answer.kind === "block" ? [answer.message] : [];
    });
    if (refusals.length > 0) {
        return refused([...refusals, STAGE_AGAIN].join("\n"));
    }
    const looked = items.length === 0 ? "did not check this" : `ran only this here: ${items.map(({ name }) => name).join(", ")}`;
    const told = `Clover Harness ${looked}. The branch does not have the harness yet: merge the branch that has it into this one. Once the project's setup mode ends, commits here are refused until then.`;
    return { stdout: "", stderr: `${told}\n`, exitCode: 0 };
}
/**
 * The program git's hooks call, through the runner, once per check that is on.
 * A check that blocks refuses the commit with its own words. A project whose lock cannot be used,
 * or whose runner file names a check that is not on, has a setup that is not right, and is told so.
 * Anything else that goes wrong refuses the commit too, as a fault of the harness: never silent, never let through.
 */
export function runGitCheck(input, context) {
    const output = gitCheckOutput(input, context);
    const known = Moment.safeParse(input.moment);
    // At a moment where nothing is stopped, such as a push, what went wrong is told and the work goes on.
    return known.success && !canBlockAt(known.data) ? { ...output, exitCode: 0 } : output;
}
function gitCheckOutput(input, context) {
    try {
        const moment = gitMoment(input.moment);
        const last = usableLock(input.projectDir);
        if (!("lock" in last)) {
            return setupWrong(last.problem, context, input.projectDir);
        }
        const item = last.lock.items.find((entry) => entry.name === input.item && entry.moments.includes(moment));
        if (item === undefined) {
            const problem = `git called the check "${input.item}" at "${moment}", and it is not on at that moment.`;
            return setupWrong(problem, context, input.projectDir);
        }
        // Git sends nothing with the moment. The files a check reads are asked of git: those staged that fit the item's patterns.
        const staged = item.files === undefined ? NONE_STAGED : context.wiring.versionControl.stagedFiles(input.projectDir, item.files, input.index);
        const event = eventAt(moment, input, staged, agentIn(context.wiring.agents, input.env));
        if (staged.unreadable.length > 0) {
            logRefusal(item, event, { unreadable: staged.unreadable.length });
            return refused(cannotRead(item.name, staged.unreadable));
        }
        const answer = runLogged(item, event, runContext(context, last.lock), false);
        if (answer.kind === "block") {
            return refused(item.files === undefined ? answer.message : `${answer.message}\n${STAGE_AGAIN}`);
        }
        return answer.kind === "add-text" ? { ...PASSED, stdout: `${answer.text}\n` } : PASSED;
    }
    catch (error) {
        const alsoWrong = logFailure(input.projectDir, input.moment, error, undefined);
        return refused([
            `The harness check "${input.item}" is broken at "${input.moment}": ${[messageOf(error), ...alsoWrong].join(" ")}`,
            "This is a fault in the harness, not in what is being committed.",
        ].join("\n"));
    }
}
