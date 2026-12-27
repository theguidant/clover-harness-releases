import { shareOfSteps, percentOf } from "./picture.js";
/** Work that got no update for this long, while its chat went on, was most likely forgotten by its agent. */
export const QUIET_AFTER_MS = 60 * 60 * 1000;
/**
 * When a piece of work, or anything it holds, was last heard of up to a moment. A sub-agent it holds that was at work
 * then counts as heard, since it reports nothing until it is over.
 */
export function heardAt(work, works, holders, time) {
    const own = Date.parse(work.ran.findLast(({ from }) => Date.parse(from) <= time)?.from ?? work.started);
    const held = works.filter((one) => holders.get(one.id)?.id === work.id && Date.parse(one.started) <= time);
    return Math.max(own, ...held.map((one) => (one.kind === "sub-agent" && (one.ended === null || Date.parse(one.ended) > time) ? time : heardAt(one, works, holders, time))));
}
/** The step of a piece of work that ran at a moment. Nothing when none did: before its start, after its end, or while it waited. */
function stepAt({ ran }, time) {
    return ran.findLast(({ from }) => Date.parse(from) <= time)?.step ?? null;
}
/**
 * What each piece of work of one session is a part of: the work of the same agent that was at one of its steps when it
 * started, the innermost first. So tracing tools place a span under the one that is active when it starts
 * (OpenTelemetry). Work that was started apart is a part of nothing, and work that was quiet for long takes in nothing new. Open work whose holder is over moves up to the next
 * one that is open, so it stays in sight. The works come in the order they started.
 */
export function holdersOf(works) {
    const holders = new Map();
    for (const work of works.filter(({ apart }) => !apart)) {
        const time = Date.parse(work.started);
        const around = works
            .filter((one) => one.kind === "work" && one.id !== work.id && one.under === work.under && (Date.parse(one.started) < time || works.indexOf(one) < works.indexOf(work)))
            .flatMap((one) => {
            const step = stepAt(one, time);
            return step === null || time - heardAt(one, works, holders, time) > QUIET_AFTER_MS ? [] : [{ id: one.id, step, started: Date.parse(one.started) }];
        })
            .toSorted((a, b) => a.started - b.started)
            .at(-1);
        if (around !== undefined) {
            holders.set(work.id, { id: around.id, step: around.step });
        }
    }
    const over = new Set(works.filter(({ ended }) => ended !== null).map(({ id }) => id));
    const upFrom = (holder) => (holder !== undefined && over.has(holder.id) ? upFrom(holders.get(holder.id)) : holder);
    return new Map([...holders].flatMap(([id, holder]) => {
        const found = over.has(id) ? holder : upFrom(holder);
        return found === undefined ? [] : [[id, found]];
    }));
}
/** How much of the work is done when each step counts for the work it holds. Only work with steps counts, since a command says nothing of the step around it. */
export function withHeld(work, held) {
    const parts = held.flatMap(({ kind, state, percent, within }) => kind !== "work" || within === null || state === "cancelled" ? [] : [{ step: within, share: state === "done" ? 1 : (percent ?? 0) / 100 }]);
    if (parts.length === 0 || work.state === "done") {
        return work;
    }
    const share = shareOfSteps(work.steps, work.count, parts);
    return {
        ...work,
        percent: share === null ? null : percentOf(share),
        steps: work.steps.map((step) => ({ ...step, percent: stepPercent(work, step, parts) })),
    };
}
function stepPercent({ steps }, step, parts) {
    const share = shareOfSteps(steps, step.count, parts, step);
    return share === null ? null : percentOf(share);
}
