import { filesUnder } from "../files/folder.js";
import { readBytes, sha256 } from "../files/json.js";
import { sideChat } from "../hosts/side-chats.js";
import { letGoAt } from "../state/blocked-finishes.js";
import { compareFiles } from "../state/file-records.js";
import { takeStopping } from "../state/stopping.js";
import { stopAnywayCommand } from "../invocation/invocation.js";
import { logRun, runUnlogged } from "./run-item.js";
const NOT_YOURS = "If you did not change a file named here, leave it as it is and tell the user.";
/** A text that differs whenever what an item's check judges files by does: the harness, the project's settings, the item, anything in the catalog, such as a rule or a tool's version. */
export function basisOf(item, projectDir, { harness, wiring, settings }) {
    const catalog = filesUnder(harness.catalogDir).map((file) => [file, readBytes(file, file).toString("base64")]);
    const inProject = wiring.checkFor(item.run.check).judgesBy?.(projectDir, wiring.versionControl);
    return sha256(JSON.stringify([harness.version, settings, item, catalog, inProject]));
}
/**
 * The files changed since the last commit that an item's check reads at this moment: after an edit, only the one edited.
 * At the finish of a side chat, only those of the work state: it may change no other, so the rest is the main agent's.
 */
function filesFor(item, event, { wiring }) {
    const changed = wiring.versionControl.changedFiles(event.projectDir, item.files ?? []);
    if (event.moment === "after-edit") {
        return changed.filter((file) => event.files.includes(file));
    }
    const inSideChat = changed.length > 0 && sideChat(event.projectDir, event.session, wiring) !== undefined;
    return inSideChat ? changed.filter((file) => wiring.workState.owns(file)) : changed;
}
/**
 * Runs an item's check on the files it has not passed as they are now, and notes them as passed when it finds nothing.
 * At a finish, those it already let the agent stop with are left out too. No such file, no run.
 */
function runOn(item, event, context) {
    const files = filesFor(item, event, context);
    if (files.length === 0) {
        return undefined;
    }
    const basis = basisOf(item, event.projectDir, context);
    const key = { projectDir: event.projectDir, item: item.name, basis };
    const passes = compareFiles({ record: "passes", ...key }, files);
    const letGo = compareFiles({ record: { letGoIn: event.session }, ...key }, passes.open);
    const toRead = event.moment === "on-finish" ? letGo.open : passes.open;
    if (toRead.length === 0) {
        return undefined;
    }
    const run = runUnlogged(item, { ...event, files: toRead }, context);
    // What the check judges by may have changed while it ran. Then nobody knows which it judged by.
    if (run.result.answer.kind === "allow" && basisOf(item, event.projectDir, context) === basis) {
        passes.note(toRead);
    }
    return {
        run,
        noteLetGo() {
            letGo.note(toRead);
        },
    };
}
/** What the user is told when the agent stops with failing checks. */
function stoppedWith(items, reason) {
    const names = items.map((item) => `"${item.name}"`).join(" and ");
    return [
        `Harness: the agent stopped although the ${items.length === 1 ? "check" : "checks"} ${names} still ${items.length === 1 ? "fails" : "fail"}.`,
        ...(reason === undefined ? [] : [`Its reason: ${/[.!?]$/.test(reason) ? reason : `${reason}.`}`]),
        ...(items.every((item) => item.moments.includes("at-commit")) ? ["A commit is still refused."] : []),
    ].join(" ");
}
/** What ends a block over files: what the agent does about a file that is not its own, and its way out. */
function endOfBlock(event, context) {
    const command = stopAnywayCommand(context.harness, event.projectDir, event.session);
    const wayOut = command === undefined ? [] : [`If you cannot put this right, run this with your reason, then finish: ${command}`];
    return [NOT_YOURS, ...wayOut].join("\n");
}
/** Checks the edited file, and tells the agent at once. */
export function checkEdit(items, event, context, guard) {
    return guard(items, (item) => runOn(item, event, context)).map(({ run }) => {
        logRun(run, { blocked: false });
        return run.result.answer;
    });
}
/**
 * Checks every changed file when the agent finishes. A check that fails blocks the finish, up to three times in a row (decision-61).
 * Then, or when the agent gave its reason, the agent may stop: the user is told, and those files block no more until one changes.
 */
export function checkFinish(items, event, context, guard) {
    const reason = takeStopping(event.projectDir, event.session);
    const runs = guard(items, (item) => runOn(item, event, context));
    const failed = runs.filter(({ run }) => run.result.answer.kind === "block");
    const finish = { projectDir: event.projectDir, session: event.session, firstTry: !event.secondTry };
    const letGo = letGoAt(finish, reason === undefined ? failed.map(({ run }) => run.item.name) : []);
    const stopping = failed.filter(({ run }) => reason !== undefined || letGo.includes(run.item.name));
    for (const each of runs) {
        const { answer } = each.run.result;
        const isLetGo = stopping.includes(each);
        logRun(each.run, {
            blocked: answer.kind === "block" && !isLetGo,
            ...(isLetGo ? { letGo: reason === undefined ? "after-three-blocks" : "reason-given" } : {}),
        });
        if (isLetGo) {
            each.noteLetGo();
        }
    }
    const answers = runs.filter((each) => !stopping.includes(each)).map(({ run }) => run.result.answer);
    const blocks = answers.flatMap((answer) => (answer.kind === "block" ? [answer.message] : []));
    const told = stopping.length === 0 ? [] : [{ kind: "allow", forUser: stoppedWith(stopping.map(({ run }) => run.item), reason) }];
    const block = blocks.length === 0 ? [] : [{ kind: "block", message: [...blocks, endOfBlock(event, context)].join("\n\n") }];
    return [...told, ...block, ...answers.filter((answer) => answer.kind !== "block")];
}
