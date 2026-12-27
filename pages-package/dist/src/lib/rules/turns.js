import { ms } from "./derive.js";
const MESSAGE_MOMENT = "each-prompt";
/** Where turns start without a transcript: at each check run of a message, the only trace of it in the harness's log. */
function startsFromLog(events) {
    return events.filter((event) => event.moment === MESSAGE_MOMENT).map((event) => ({ at: ms(event.time), text: null, steps: [] }));
}
/** Where turns start with a transcript: at each message, with the steps up to the next one. */
function startsFromTranscript(steps) {
    const before = [];
    const starts = [];
    for (const step of steps) {
        if (step.kind === "message") {
            starts.push({ at: ms(step.time), text: step.text, steps: [] });
        }
        else {
            (starts.at(-1)?.steps ?? before).push(step);
        }
    }
    return { before, starts };
}
/** The turn something at a time belongs to: the last one started by then, or the first. */
export function turnAt(turns, at) {
    return [...turns].reverse().find((turn) => turn.start <= at) ?? turns[0];
}
/**
 * A session split into turns, the way Langfuse and LangSmith show an agent's run as steps: each message of the person
 * starts a turn, and every reply, tool call, check run and commit after it belongs to that turn. With the agent's
 * transcript, each turn carries the message's words; without it, turns start at the check runs of each message.
 * The message's check runs come a fraction of a second after the message, so they fall in its own turn.
 */
export function turnsOf(session, transcript) {
    const events = [...session.events].sort((a, b) => ms(a.time) - ms(b.time));
    const { before, starts } = transcript === null ? { before: [], starts: startsFromLog(events) } : startsFromTranscript(transcript);
    const sessionStart = Math.min(ms(session.first), ...starts.map((start) => start.at));
    const opening = starts[0] === undefined || starts[0].at > sessionStart ? [{ at: sessionStart, text: null, steps: before }] : [];
    const turns = [...opening, ...starts].map((start, index) => ({
        index,
        start: start.at,
        end: Math.max(start.at, ...start.steps.map((step) => ms(step.time))),
        message: index < opening.length ? null : index - opening.length + 1,
        text: start.text,
        steps: start.steps,
        events: [],
        commits: [],
        blocks: 0,
        findings: 0,
        overrides: 0,
    }));
    for (const event of events) {
        const turn = turnAt(turns, ms(event.time));
        turn?.events.push(event);
        if (turn !== undefined) {
            turn.end = Math.max(turn.end, ms(event.time) + event.durationMs);
        }
    }
    for (const commit of session.commits) {
        const turn = turnAt(turns, ms(commit.time));
        turn?.commits.push(commit);
        if (turn !== undefined) {
            turn.end = Math.max(turn.end, ms(commit.time));
        }
    }
    for (const turn of turns) {
        turn.blocks = turn.events.filter((event) => event.blocked).length;
        turn.findings = turn.events.filter((event) => ["finding", "blocked-again", "overridden"].includes(event.result)).length;
        turn.overrides = turn.events.filter((event) => event.letGo !== null).length;
    }
    return turns;
}
/** The person's message whose turn a time falls in: the last one sent at or before it. Nothing before the first message. */
export function messageAt(transcript, at) {
    return transcript.flatMap((step) => (step.kind === "message" && ms(step.time) <= at ? [step] : [])).at(-1);
}
/** The agent writes a refusal down milliseconds after the check gave it. Anything further apart is another refusal. */
const SAME_REFUSAL_MS = 2000;
/** The tool call a check run blocked: the one refused with the run's words, closest in time. Nothing when the transcript lacks it. */
export function blockedCall(transcript, run) {
    const { said, time } = run;
    if (said === null) {
        return undefined;
    }
    const found = transcript.flatMap((step) => {
        if (step.kind !== "tool" || step.refused?.said.includes(said) !== true) {
            return [];
        }
        const apart = Math.abs(ms(step.refused.time) - ms(time));
        return apart <= SAME_REFUSAL_MS ? [{ step, apart }] : [];
    });
    return found.sort((a, b) => a.apart - b.apart)[0]?.step;
}
/** Everything in a turn after its message, in time order. */
export const activityOf = ({ steps, events, commits }) => [
    ...steps.map((step) => ({ kind: "step", at: ms(step.time), step })),
    ...events.map((event) => ({ kind: "run", at: ms(event.time), event })),
    ...commits.map((commit) => ({ kind: "commit", at: ms(commit.time), commit })),
].toSorted((a, b) => a.at - b.at);
