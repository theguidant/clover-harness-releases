import { defaultAnswers } from "../catalog/catalog.js";
import { allowed, PASSED_BEFORE } from "../checks/check.js";
import { PROJECT_LAYER } from "../contracts/catalog.js";
import { atEveryToolCall } from "../contracts/moment.js";
import { messageOf } from "../errors.js";
import { fitsPatterns } from "../files/patterns.js";
import { answersIn } from "../lock/lock.js";
import { appendLog } from "../log/log.js";
import { startCheckRun } from "../monitor/check-runs.js";
import { projectPass } from "../state/file-records.js";
function now() {
    return new Date().toISOString();
}
/** Who a log line names: the agent and session of an event an agent sent or of the task it is about to mark Done, nobody for one git started. */
function sender(event) {
    if (event.moment === "before-done") {
        return { ...event.madeBy, ...(event.work === undefined ? {} : { task: event.work.task }) };
    }
    return "agent" in event ? { agent: event.agent, session: event.session } : {};
}
/**
 * Whether a refusal of this check only warns: in the setup mode, for the harness's own checks that are not kept strict.
 * A check of the project itself refuses all the same, since the user took it in; so does all of them before a task is Done.
 */
function onlyWarns(item, moment, { inSetupMode }) {
    return inSetupMode === true && item.evenInSetupMode !== true && item.layer !== PROJECT_LAYER && moment !== "before-done";
}
/** A refusal as a warning. The end of a turn takes no text, so there it passes in silence; the log holds it. */
function asWarning(moment, message) {
    return moment === "on-finish" ? { kind: "allow" } : { kind: "add-text", text: `This goes through because the project is in its setup mode. Once that ends, it is refused.\n${message}` };
}
/** What a check is handed when it runs in a project: the context, and every answer the project's lock is set up with. */
export function runContext(context, lock) {
    const { setupMode, knownFaults } = lock;
    return {
        ...context,
        settings: answersIn(lock, defaultAnswers(context.harness.catalogDir)),
        items: new Set(lock.items.map(({ name }) => name)),
        inSetupMode: setupMode !== undefined,
        ...(knownFaults === undefined ? {} : { knownFaults }),
    };
}
/** Each moment as the task monitor names it after a check. */
const WHEN = {
    "session-start": "at the start of the session",
    "each-prompt": "at a message",
    "before-action": "before an action",
    "after-edit": "after an edit",
    "on-finish": "at the end of the turn",
    "at-commit": "at the commit",
    "commit-message": "on the commit's message",
    "before-done": "before the task is Done",
    "at-push": "at the push",
    "on-build-server": "on the build server",
};
/** How much of a check's words the task monitor keeps. The log keeps all of them. */
const NOTE_LENGTH = 200;
/** The session a check runs for: the agent's, or that of the agent whose command started git. */
function sessionOf(event) {
    return ("session" in event ? event.session : "madeBy" in event ? event.madeBy?.session : undefined) ?? null;
}
/** Runs a check that can take long, and shows the run on the task monitor from its start to its end. */
function onMonitor(item, event, run) {
    const shown = startCheckRun(event.projectDir, sessionOf(event), `${item.name}, ${WHEN[event.moment]}`);
    try {
        const result = run(shown.count);
        const said = whatItSaid(result.answer)?.said?.split("\n")[0]?.slice(0, NOTE_LENGTH);
        shown.end(result.answer.kind === "block" ? "failed" : "done", said === "" ? undefined : said);
        return result;
    }
    catch (error) {
        shown.end("failed", messageOf(error).slice(0, NOTE_LENGTH));
        throw error;
    }
}
/** The pass of a check that judges the whole project by the files its item names, when it is handed a file to run for. */
function passOf(check, item, event, { wiring }) {
    const { files: patterns } = item;
    const runs = check.onWholeProject?.(item.run.options, event.moment);
    if (runs === undefined || patterns === undefined || !("files" in event) || event.files.length === 0) {
        return undefined;
    }
    const { projectDir } = event;
    return projectPass(projectDir, JSON.stringify([runs, patterns]), () => wiring.versionControl.projectFiles(projectDir).filter((file) => fitsPatterns(file, patterns)));
}
/** Runs one item's check on an event, or takes over that it passed before on the same project. For a caller that knows only later whether a block counts, and logs the run then. */
export function runUnlogged(item, event, context) {
    const started = performance.now();
    const check = context.wiring.checkFor(item.run.check);
    const pass = passOf(check, item, event, context);
    if (pass?.held === true) {
        return { item, event, result: allowed({ [PASSED_BEFORE]: 1 }), durationMs: Math.round(performance.now() - started) };
    }
    const run = (counting) => check.run(event, item.run.options, counting);
    const result = check.long === true ? onMonitor(item, event, (count) => run({ ...context, count })) : run(context);
    const durationMs = Math.round(performance.now() - started);
    if (result.answer.kind === "allow" && result.rules.length === 0) {
        pass?.note();
    }
    if (result.answer.kind !== "block" || !onlyWarns(item, event.moment, context)) {
        return { item, event, result, durationMs };
    }
    const { message } = result.answer;
    return { item, event, result: { ...result, answer: asWarning(event.moment, message) }, letThrough: message, durationMs };
}
/** Logs a run, where the moment's runs are logged. */
export function logRun({ item, event, result, letThrough, durationMs }, outcome) {
    if (letThrough !== undefined) {
        logLine(item, event, { fired: true, answer: "block", said: letThrough, blocked: false, letGo: "setup-mode", durationMs, rules: result.rules, facts: result.facts });
        return;
    }
    const said = whatItSaid(result.answer);
    if (said !== undefined || !atEveryToolCall(event.moment)) {
        logLine(item, event, { fired: said !== undefined, ...said, ...outcome, durationMs, rules: result.rules, facts: result.facts });
    }
}
/** What a check that fired answered, and its words. Nothing when it let the step through. */
function whatItSaid(answer) {
    switch (answer.kind) {
        case "allow":
            return undefined;
        case "block":
            return { answer: "block", said: answer.message };
        case "add-text":
            return { answer: "add-text", said: answer.text };
    }
}
/**
 * Runs one item's check on an event, logs the run and gives the check's answer.
 * `retrying` is true when the agent is already trying again after a block, so a block no longer counts as one.
 */
export function runLogged(item, event, context, retrying) {
    const run = runUnlogged(item, event, context);
    logRun(run, { blocked: run.result.answer.kind === "block" && !retrying });
    return run.result.answer;
}
/** Logs that an item's check was stopped before it could run, because what it was to read could not be read. */
export function logRefusal(item, event, facts) {
    logLine(item, event, { fired: true, blocked: true, answer: "block", durationMs: 0, rules: [], facts });
}
function logLine(item, event, outcome) {
    appendLog(event.projectDir, {
        type: "check",
        time: now(),
        ...sender(event),
        moment: event.moment,
        check: item.name,
        ...outcome,
    });
}
/**
 * Logs that no check could give an answer. Never throws: what went wrong while logging
 * comes back as sentences, because whoever hears about the failure must hear that too.
 */
export function logFailure(projectDir, moment, error, agent) {
    try {
        appendLog(projectDir, {
            type: "failure",
            time: now(),
            ...(agent === undefined ? {} : { agent }),
            moment,
            error: messageOf(error),
        });
        return [];
    }
    catch (logError) {
        return [`The failure could not be logged: ${messageOf(logError)}`];
    }
}
