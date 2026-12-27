import { counted } from "../files/words.js";
import { AWAY_COMMAND } from "../invocation/invocation.js";
import { START_SCRIPT } from "../invocation/start-script.js";
import { monitored } from "../monitor/monitor.js";
import { AwayMode, forgetAway, noteAway, readAway } from "../state/away.js";
const COMMAND = `sh ${START_SCRIPT} ${AWAY_COMMAND}`;
const HOUR_MS = 60 * 60 * 1000;
/** How many tasks a message names. The rest are counted. */
const NAMED = 5;
/** After this many tries to finish in a row with no tool call in between, the agent may stop: sending it on does nothing. */
const IDLE_LIMIT = 3;
/** A session whose user is away, for whoever needs them to be. */
function awayNow(projectDir, session) {
    const away = readAway(projectDir, session);
    if (away === undefined) {
        throw new Error(`The away mode is not on in this chat. \`${COMMAND} start\` starts it.`);
    }
    return away;
}
/** The tasks the agent can work on: not done, not held for the user, and with no open subtask, which comes first. */
function tasksLeft(workState, projectDir, { held }) {
    const open = workState.tasks(projectDir).filter(({ status }) => !workState.done(status));
    const parents = new Set(open.map(({ parent }) => parent));
    const waiting = new Set(held.map(({ task }) => task));
    return open.filter(({ id }) => !parents.has(id) && !waiting.has(id));
}
/** Tasks as a message names them: the first few, and how many more there are. */
function named(tasks) {
    const first = tasks.slice(0, NAMED).map(({ id, title }) => `${id} ${title}`);
    return [...first, ...(tasks.length > NAMED ? [`and ${String(tasks.length - NAMED)} more`] : [])].join("; ");
}
/** What the agent does next, by the mode that is on. */
function nextUp(workState, projectDir, away) {
    const [mode] = away.modes;
    if (mode === undefined) {
        return `The away mode is through. \`${COMMAND} end\` ends it and prints what the user's report needs.`;
    }
    const left = mode === "tasks" ? tasksLeft(workState, projectDir, away) : [];
    return left.length === 0
        ? `The mode is "${mode}". The skill "${AWAY_COMMAND}" says what it asks. When it is through, \`${COMMAND} next "<what came of it>"\` starts the one after it.`
        : `The mode is "${mode}", with ${counted(left.length, "task")} left: ${named(left)}. ` +
            `Go on with one. A task that needs the user is held with \`${COMMAND} hold <task> "<what it needs from them>"\`.`;
}
/** Lets the machine sleep again when the away mode held it awake. */
function release(keepAwake, away) {
    if (away?.heldAwakeBy !== undefined) {
        keepAwake.release(away.heldAwakeBy);
    }
}
/**
 * What the agent is told at the start. The questions are a reply of their own, which the finish check answers by sending the agent on:
 * an agent told to write them between two commands wrote none.
 */
export const QUESTIONS = "First look at the open tasks and the project, and change nothing yet. Then write the user two to four questions as your whole reply, each with the safe answer you go by until they say otherwise, " +
    "and end your turn. You are sent on at once, so this holds nothing up.";
/** Starts the away mode in a session. A start while it is on takes the new wishes and keeps what was held and what came of the modes before. */
export function startAway({ workState, keepAwake }, projectDir, session, wishes, now) {
    const before = readAway(projectDir, session);
    release(keepAwake, before);
    const heldAwakeBy = keepAwake.available ? keepAwake.hold(Math.ceil(wishes.hours * 60 * 60)) : undefined;
    const away = {
        since: before?.since ?? new Date(now).toISOString(),
        until: new Date(now + wishes.hours * HOUR_MS).toISOString(),
        // The order is always the same, whatever order they were typed in.
        modes: AwayMode.options.filter((mode) => wishes.modes.includes(mode)),
        ...(wishes.words === undefined ? {} : { words: wishes.words }),
        push: wishes.push,
        held: before?.held ?? [],
        came: before?.came ?? [],
        idle: 0,
        timeTold: false,
        ...(heldAwakeBy === undefined ? {} : { heldAwakeBy }),
    };
    noteAway(projectDir, session, away);
    return [
        `The away mode is on until ${away.until}, with the modes ${away.modes.join(", ")}. ${away.push ? "The user allowed you to push." : "A push is refused until the user allows it."}`,
        keepAwake.available
            ? "The machine is held awake. A closed lid still puts it to sleep, which stops you."
            : "The harness cannot hold this system awake. If it sleeps, you stop.",
        ...(before === undefined && !wishes.safe ? [QUESTIONS] : []),
        nextUp(workState, projectDir, away),
    ].join("\n");
}
/** Holds a task for the user, with what it needs from them. */
export function holdTask(workState, projectDir, session, task, why) {
    const away = awayNow(projectDir, session);
    const known = workState.tasks(projectDir).find(({ id }) => id.toLowerCase() === task.toLowerCase());
    if (known === undefined) {
        throw new Error(`There is no task ${task}.`);
    }
    const held = { ...away, held: [...away.held.filter((one) => one.task !== known.id), { task: known.id, why }] };
    noteAway(projectDir, session, held);
    return `${known.id} is held for the user. ${nextUp(workState, projectDir, held)}`;
}
/** Ends the mode that is on, and starts the one after it. The mode "tasks" ends only when no task is left. */
export function nextMode(workState, projectDir, session, what) {
    const away = awayNow(projectDir, session);
    const [mode, ...modes] = away.modes;
    if (mode === undefined || (mode === "tasks" && tasksLeft(workState, projectDir, away).length > 0)) {
        throw new Error(nextUp(workState, projectDir, away));
    }
    const next = { ...away, modes, came: [...away.came, { mode, what }] };
    noteAway(projectDir, session, next);
    return nextUp(workState, projectDir, next);
}
/** Lets the agent finish its turn once, while something it started in the background goes on. Its end starts the agent again. */
export function waitForWork(wiring, projectDir, session, what, now) {
    const away = awayNow(projectDir, session);
    const running = monitored(projectDir, wiring, now).some((work) => work.session === session && (work.kind === "command" || work.kind === "sub-agent") && work.state === "running");
    if (!running) {
        throw new Error("Nothing runs in the background of this chat, so nothing would start you again. Go on with other work.");
    }
    noteAway(projectDir, session, { ...away, waits: what });
    return `You may end your turn once, to wait for this: ${what}`;
}
/** What the report to the user is made from. */
export function awayFacts({ workState }, projectDir, session) {
    const away = awayNow(projectDir, session);
    const since = (time) => time !== null && Date.parse(time) >= Date.parse(away.since);
    const tasks = workState.tasks(projectDir);
    const done = tasks.filter(({ status, updated }) => workState.done(status) && since(updated));
    const asked = workState.decisions(projectDir).filter(({ date }) => since(date));
    const left = away.modes[0] === "tasks" ? tasksLeft(workState, projectDir, away) : [];
    const part = (title, lines) => [`${title}:`, ...(lines.length === 0 ? ["  none"] : lines.map((line) => `  ${line}`))];
    return [
        `Away since ${away.since}, until ${away.until}.${away.words === undefined ? "" : ` The user's words: ${away.words}`}`,
        ...part("Tasks marked Done", done.map(({ id, title }) => `${id} ${title}`)),
        ...part("Decisions recorded, with how they stand", asked.map(({ id, title, status }) => `${id} (${status}) ${title}`)),
        ...part("Held for the user", away.held.map(({ task, why }) => `${task}: ${why}`)),
        ...part("What came of each mode", away.came.map(({ mode, what }) => `${mode}: ${what}`)),
        ...part("Modes not through", away.modes),
        ...part("Tasks not reached", left.map(({ id, title }) => `${id} ${title}`)),
    ].join("\n");
}
/** Ends the away mode of a session, and gives what the report to the user is made from. */
export function endAway(wiring, projectDir, session) {
    const facts = awayFacts(wiring, projectDir, session);
    release(wiring.keepAwake, readAway(projectDir, session));
    forgetAway(projectDir, session);
    return `The away mode is off. Write the user a report from this, in the form the skill "${AWAY_COMMAND}" gives.\n${facts}`;
}
/** Judges an agent's try to finish while the user is away. Nothing when they are not. */
export function finishAway(workState, projectDir, session, now) {
    const away = readAway(projectDir, session);
    if (away === undefined) {
        return undefined;
    }
    const { waits, ...rest } = away;
    if (waits !== undefined) {
        noteAway(projectDir, session, { ...rest, idle: 0 });
        return { stop: true };
    }
    if (away.idle >= IDLE_LIMIT) {
        noteAway(projectDir, session, { ...away, idle: 0 });
        return { stop: true, forUser: "Away mode: the agent stopped with work left, after it was sent on three times and did nothing." };
    }
    noteAway(projectDir, session, { ...away, idle: away.idle + 1 });
    const text = isLate(away, now) ? timeUp(away) : `The user is away until ${away.until}, so do not stop yet. ${nextUp(workState, projectDir, away)} To wait for something you run in the background: \`${COMMAND} wait "<what>"\`.`;
    return { stop: false, text };
}
const isLate = ({ until }, now) => now >= Date.parse(until);
const timeUp = ({ until }) => `The time of the away mode was up at ${until}. Start nothing new: bring the change you are at to a state that works and commit it, then \`${COMMAND} end\` prints what the user's report needs.`;
/** Notes that the agent does something, so its tries to finish count from the start. Gives what it is told when the time is up, once. */
export function actAway(projectDir, session, away, now) {
    const tell = isLate(away, now) && !away.timeTold;
    if (away.idle > 0 || tell) {
        noteAway(projectDir, session, { ...away, idle: 0, timeTold: away.timeTold || tell });
    }
    return tell ? timeUp(away) : undefined;
}
/** What the agent is told when its user writes while they are said to be away. */
export function userWrote(away) {
    return (`The user wrote while the away mode is on (until ${away.until}). If they only answer your questions or tell you how to work, take that in and go on; ` +
        `\`${COMMAND} start\` with new options changes the modes, the time or whether you may push. In any other case they are back: \`${COMMAND} end\` prints what your report needs, and the report comes before anything else.`);
}
/** What the agent is told when it wants to stop for an answer. */
export const NO_QUESTIONS = "The user is away, so a question box would wait until they are back. If the choice can be undone, take the one you recommend, record it as a question for them, and go on. " +
    `If it cannot, hold the task with \`${COMMAND} hold <task> "<what it needs from them>"\` and go to other work.`;
/** What the agent is told when it pushes without the user's word. */
export const NO_PUSH = "The user is away and did not allow you to push. Commit, go on, and name the push in your report.";
