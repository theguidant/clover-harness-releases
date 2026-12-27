const MARKS = { pending: " ", running: ">", done: "x", failed: "!", cancelled: "-" };
const INDENT = "  ";
/** Work that ended longer ago than this is only printed when all of it is asked for. */
const RECENT_MS = 24 * 60 * 60 * 1000;
function counted({ percent, count }) {
    const share = percent === null ? [] : [`${String(percent)}%`];
    if (count === null || count.unit === "%") {
        return share;
    }
    const total = count.total === null ? "" : ` of ${String(count.total)}`;
    return [...share, `${String(count.done)}${total}${count.unit === null ? "" : ` ${count.unit}`}`];
}
function stepLine(step) {
    const deep = INDENT.repeat(step.number.split(".").length);
    return `${deep}[${MARKS[step.state]}] ${[`${step.number} ${step.title}`, ...counted(step)].join(", ")}`;
}
function linesOf(work, all) {
    const waits = work.waitsFor === null ? [] : [`for ${work.waitsFor.what}`];
    const own = [
        `${work.id} ${work.kind}: ${work.title}${work.within === null ? "" : ` (in step ${work.within})`}`,
        `${INDENT}${[work.state, ...waits, ...(work.state === "done" ? [] : counted(work)), ...(work.note === null ? [] : [work.note])].join(", ")}`,
        ...work.steps.map(stepLine),
    ];
    const within = all.filter((one) => one.parent === work.id).flatMap((one) => linesOf(one, all));
    return [...own, ...within.map((line) => `${INDENT}${line}`)];
}
/** The work on the monitor for a person or an agent to read: what is open or ended in the last day, or all of it. */
export function printedWork(works, all, now) {
    const shown = works.filter((work) => all || work.ended === null || (!work.dismissed && now - Date.parse(work.ended) < RECENT_MS));
    const ids = new Set(shown.map((work) => work.id));
    const lines = shown.filter((work) => work.parent === null || !ids.has(work.parent)).flatMap((work) => linesOf(work, shown));
    return lines.length === 0 ? ["No work is on the monitor."] : lines;
}
/** What one line of the monitor's file says, for a person or an agent to read. */
function happened(line) {
    switch (line.what) {
        case "started":
            return `started: ${line.title}`;
        case "added":
            return `step ${line.step} added: ${line.title}`;
        case "moved":
            return `step ${line.step} ${line.to}`;
        case "counted":
            return [`counted ${String(line.done)}`, ...(line.total === undefined ? [] : [`of ${String(line.total)}`]), ...(line.unit === undefined ? [] : [line.unit])].join(" ");
        case "waited":
            return `waits for ${line.for}`;
        case "placed":
            return "place noted";
        case "dismissed":
            return "dismissed";
        case "restored":
            return "brought back";
        case "ended":
            return [line.as, ...(line.note === undefined ? [] : [line.note])].join(": ");
    }
}
/** All there is to see of one piece of work, a heading for each part there is. */
export function printedDetails({ asked, model, output, steps, lines }) {
    const part = (heading, texts) => (texts.length === 0 ? [] : [`${heading}:`, ...texts.map((text) => `${INDENT}${text}`)]);
    const parts = [
        ...part("Asked", asked === null ? [] : asked.split("\n")),
        ...part("Model", model === null ? [] : [model]),
        ...part(`Output, the end of ${output?.file ?? ""}`, output === null ? [] : output.end.split("\n")),
        ...part("Latest steps", steps.map((step) => `${step.time} ${step.kind === "tool" ? [step.tool, ...(step.subject === undefined ? [] : [step.subject])].join(": ") : `${step.kind}: ${step.text}`}`)),
        ...part("What happened", lines.map((line) => `${line.time} ${happened(line)}`)),
    ];
    return parts.length === 0 ? ["There is nothing more to see of it."] : parts;
}
