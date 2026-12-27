import { logLines } from "./log.js";
/** What came of a check run. See `RunResult` for each result. */
function runResult(line) {
    if (line.blocked) {
        return "blocked";
    }
    if (line.letGo !== undefined) {
        return "overridden";
    }
    if (!line.fired) {
        return "passed";
    }
    return line.answer === "block" ? "blocked-again" : line.answer === "add-text" ? "note" : "finding";
}
/** A log line as `harness checks runs` prints it, with what came of it. A hook that failed has no check, and its error. */
function runOf(line) {
    const common = { time: line.time, agent: line.agent ?? null };
    if (line.type === "failure") {
        return { ...common, session: null, moment: line.moment, check: null, fired: false, blocked: false, durationMs: 0, answer: null, said: null, letGo: null, error: line.error, result: "failed" };
    }
    return {
        ...common,
        session: line.session ?? null,
        moment: line.moment,
        check: line.check,
        fired: line.fired,
        blocked: line.blocked,
        durationMs: line.durationMs,
        answer: line.answer ?? null,
        said: line.said ?? null,
        letGo: line.letGo ?? null,
        error: null,
        result: runResult(line),
    };
}
/** Every line of the project's check log, oldest first, each with what came of it. */
export function runsIn(projectDir) {
    return logLines(projectDir).map(runOf);
}
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
/** A session counts as working while its hooks logged something in the last few minutes. */
const WORKING_WITHIN = 6 * MINUTE;
/** After the agent finished its turn, it waits for the person's next message. */
const WAITING_WITHIN = 2 * HOUR;
/** Work this long after the last logged check run means the agent carried on: a refused tool call doesn't stop it. */
const CARRIED_ON_AFTER = 30_000;
/** Whether a session's agent finished its turn and has not carried on since, from its last check run and its last writing to its transcript. */
export function turnIsOver(last, activeAt) {
    return last.moment === "on-finish" && !last.blocked && activeAt - Date.parse(last.time) <= CARRIED_ON_AFTER;
}
/**
 * Whether a session's agent is working, waiting for the person, stopped by a check, quiet, or done, from its last check
 * run and when its agent last wrote its transcript. Nothing logged means it ended.
 */
export function signalOf(last, now, activeAt) {
    if (last === undefined) {
        return "ended";
    }
    const lastAt = Date.parse(last.time);
    if (activeAt !== null && activeAt - lastAt > CARRIED_ON_AFTER) {
        const quiet = now - activeAt;
        return quiet < WORKING_WITHIN ? "working" : quiet < DAY ? "idle" : "ended";
    }
    const age = now - lastAt;
    if (last.blocked && age < WAITING_WITHIN) {
        return "blocked";
    }
    if (age < WORKING_WITHIN && last.moment !== "on-finish") {
        return "working";
    }
    if (age < WAITING_WITHIN) {
        return last.moment === "on-finish" ? "waiting" : "idle";
    }
    return age < DAY ? "idle" : "ended";
}
