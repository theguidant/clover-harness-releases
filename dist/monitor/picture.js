function branch(title) {
    return { title, state: "pending", count: null, steps: [] };
}
/** A percentage as a screen shows it. Rounded down, so 100 means all of it. */
export function percentOf(share) {
    return Math.floor(share * 100);
}
/**
 * How much of the work, or of one step of it, is done, from 0 to 1: the mean of the steps right within it and of the
 * work it holds, or else its own count. Nothing when there is nothing to count. A cancelled step counts for nothing on
 * either side.
 */
export function shareOfSteps(steps, count, held = [], of) {
    if (of?.state === "done") {
        return 1;
    }
    const before = of === undefined ? "" : `${of.number}.`;
    const right = steps.filter(({ number, state }) => number.startsWith(before) && !number.slice(before.length).includes(".") && state !== "cancelled");
    const shares = [...right.map((step) => shareOfSteps(steps, step.count, held, step) ?? 0), ...held.filter(({ step }) => step === of?.number).map(({ share }) => share)];
    if (shares.length > 0) {
        return shares.reduce((sum, share) => sum + share, 0) / shares.length;
    }
    return count?.total ? Math.min(1, count.done / count.total) : null;
}
const shownPercent = (share) => (share === null ? null : percentOf(share));
/** The steps on the way to a number, the outermost first and the step itself last. Nothing when there is no such step. */
function wayTo(whole, number) {
    const way = [whole];
    for (const place of number.split(".")) {
        const next = way.at(-1)?.steps[Number(place) - 1];
        if (next === undefined) {
            return undefined;
        }
        way.push(next);
    }
    return way;
}
/** Whether nothing more is to be done on a step. */
function isOver(step) {
    return step.state === "done" || step.state === "cancelled";
}
/** The number of the step that is on, the innermost one. Nothing when none is. */
function stepOn(step) {
    const at = step.steps.findIndex((one) => one.state === "running");
    const on = step.steps[at];
    if (on === undefined) {
        return null;
    }
    const within = stepOn(on);
    return within === null ? String(at + 1) : `${String(at + 1)}.${within}`;
}
/** Runs the first step still to do, and the first within it, unless one is running already or one failed. */
function goOn(step) {
    if (step.steps.length === 0 || step.steps.some((one) => one.state === "failed")) {
        return;
    }
    const next = step.steps.find((one) => one.state === "running") ?? step.steps.find((one) => one.state === "pending");
    if (next !== undefined) {
        next.state = "running";
        goOn(next);
    }
}
/** Moves a step, then closes each step around it whose own steps are all over, and goes on to the next one. */
function move(way, to) {
    const [step, ...around] = way.toReversed();
    if (step === undefined) {
        return;
    }
    step.state = to;
    for (const outer of around.slice(0, -1)) {
        outer.state = to === "failed" ? "failed" : outer.steps.every(isOver) ? "done" : "running";
    }
    const whole = way[0];
    if (whole !== undefined) {
        goOn(whole);
    }
}
/** Adds a step at its number when that is the next free place. A number already taken is a line that was written twice. */
function addStep(whole, number, title) {
    const places = number.split(".");
    const last = Number(places.pop());
    const outer = places.length === 0 ? whole : wayTo(whole, places.join("."))?.at(-1);
    if (outer?.steps.length === last - 1) {
        outer.steps.push(branch(title));
        goOn(whole);
    }
}
/** Closes what is left open when the work ends: all of it when it is done, else only what was running. */
function close(step, as) {
    for (const one of step.steps) {
        close(one, as);
        if (as === "done" ? !isOver(one) : one.state === "running") {
            one.state = as;
        }
    }
}
function begin(line) {
    const whole = { ...branch(line.title), before: null };
    whole.steps = (line.steps ?? []).map(branch);
    goOn(whole);
    return {
        id: line.id,
        kind: line.kind,
        title: line.title,
        task: line.task ?? null,
        state: "running",
        waitsFor: null,
        note: null,
        byUser: false,
        started: line.time,
        ended: null,
        lastLine: line.time,
        output: null,
        subAgent: null,
        process: line.program ?? null,
        under: null,
        apart: line.apart ?? false,
        ran: [{ from: line.time, step: stepOn(whole) }],
        whole,
    };
}
/** Dismissed while it was open, named work counts as cancelled until it is brought back. It is then as it was, its steps too. */
function putAway(work, { what, time }) {
    if (what === "dismissed" && work.ended === null && work.kind === "work") {
        work.whole.before = work.state;
        work.state = "cancelled";
        work.ended = time;
        work.byUser = true;
        work.ran.push({ from: time, step: null });
    }
    else if (what === "restored" && work.whole.before !== null) {
        work.state = work.whole.before;
        work.ended = null;
        work.byUser = false;
        work.whole.before = null;
        work.ran.push({ from: time, step: work.state === "running" ? stepOn(work.whole) : null });
    }
}
/** Takes in one line of a piece of work that is known. */
function take(work, line) {
    if (line.what === "started") {
        return;
    }
    if (line.what === "dismissed" || line.what === "restored") {
        putAway(work, line);
        return;
    }
    if (line.what === "placed") {
        work.output = line.output ?? work.output;
        work.subAgent = line.subAgent ?? work.subAgent;
        work.under = line.under ?? work.under;
        return;
    }
    work.lastLine = line.time;
    if (line.what === "waited") {
        work.state = "waiting";
        work.waitsFor = { what: line.for, on: line.on };
        work.ran.push({ from: line.time, step: null });
        return;
    }
    work.waitsFor = null;
    work.state = "running";
    work.ended = null;
    work.byUser = false;
    work.whole.before = null;
    switch (line.what) {
        case "added":
            addStep(work.whole, line.step, line.title);
            break;
        case "moved": {
            const way = wayTo(work.whole, line.step);
            if (way !== undefined) {
                move(way, line.to);
            }
            break;
        }
        case "counted": {
            const step = line.step === undefined ? work.whole : wayTo(work.whole, line.step)?.at(-1);
            if (step !== undefined) {
                step.count = { done: line.done, total: line.total ?? step.count?.total ?? null, unit: line.unit ?? step.count?.unit ?? null };
            }
            break;
        }
        case "ended":
            work.state = line.as;
            work.whole.state = line.as;
            work.ended = line.time;
            work.note = line.note ?? null;
            work.byUser = line.by === "user";
            close(work.whole, line.as);
    }
    work.ran.push({ from: line.time, step: work.ended === null ? stepOn(work.whole) : null });
}
/** The steps as one list, each followed by the steps within it. */
function listed(steps, within = "") {
    return steps.flatMap((step, at) => {
        const number = `${within}${String(at + 1)}`;
        return [
            { number, title: step.title, state: step.state, count: step.count },
            ...listed(step.steps, `${number}.`),
        ];
    });
}
/**
 * What a list of lines comes to: each piece of work once, in the order they started. A line for work that never started
 * is passed over, and so is a line that was written twice.
 */
export function pictureOf(lines) {
    const known = new Map();
    for (const line of lines) {
        const work = known.get(line.id);
        if (work !== undefined) {
            take(work, line);
        }
        else if (line.what === "started") {
            known.set(line.id, begin(line));
        }
    }
    return [...known.values()].map(({ whole, ...work }) => {
        const steps = listed(whole.steps);
        return {
            ...work,
            percent: shownPercent(work.state === "done" ? 1 : shareOfSteps(steps, whole.count)),
            count: whole.count,
            steps: steps.map((step) => ({ ...step, percent: shownPercent(shareOfSteps(steps, step.count, [], step)) })),
        };
    });
}
/** When each piece of work was last dismissed. Nothing for one that was brought back. */
export function dismissedAt(lines) {
    const times = new Map();
    for (const line of lines) {
        if (line.what === "dismissed") {
            times.set(line.id, Date.parse(line.time));
        }
        else if (line.what === "restored") {
            times.delete(line.id);
        }
    }
    return times;
}
