import { CHECKS_COMMAND, SETTLE_WORD } from "../invocation/invocation.js";
import { CHECKS_REPORT_AS_TYPED, SAMPLE_AS_TYPED, START_SCRIPT } from "../invocation/start-script.js";
import { reportedRefusals } from "../log/reported-refusals.js";
import { catalogItem } from "../catalog/catalog.js";
import { PASSED_BEFORE } from "../checks/check.js";
import { atEveryToolCall, budgetAt, Moment } from "../contracts/moment.js";
import { checkLines, LOG_PATH } from "../log/log.js";
import { requireLock } from "../lock/lock.js";
import { catalogDir } from "../package.js";
import { provenExamples } from "./examples.js";
/** Findings a check must have before its false alarms are counted against it (decision-121). */
export const COUNT_AFTER = 20;
/** The largest share of a check's findings that may be false alarms (decision-121). */
const FALSE_ALARM_SHARE = 0.1;
/** How many of a check's latest runs at a moment say whether it is slow now. Its whole log would hide a slow week behind quick months. */
const LATEST_RUNS = 20;
/** The first moment the check is on at where its latest runs take longer on average than the moment's budget, if any. A run on no file did nothing, and neither did one that took over an earlier pass. */
function overBudget(moments, own) {
    return moments
        .map((moment) => {
        const latest = own.filter((line) => line.moment === moment && line.facts.files !== 0 && line.facts[PASSED_BEFORE] === undefined).slice(-LATEST_RUNS);
        return { moment, meanMs: latest.reduce((sum, line) => sum + line.durationMs, 0) / Math.max(1, latest.length) };
    })
        .find(({ moment, meanMs }) => meanMs > budgetAt(moment));
}
/** What an agent is told of a check that takes longer than it may. */
export function slowTold(name, { moment, meanMs }) {
    return [
        `The check ${name} is over its time limit at ${moment}: its latest runs take ${String(Math.round(meanMs))} ms on average, with ${String(budgetAt(moment))} ms as the limit.`,
        "Tell the user and propose one of three: make it faster, move it to a later moment, or drop it.",
        `One that runs tests gets faster when it runs only those the change can break at a commit, and all of them before a task is Done: ${SAMPLE_AS_TYPED} prints how.`,
        `${CHECKS_REPORT_AS_TYPED} shows every check.`,
    ].join(" ");
}
/** The items whose latest runs take longer than they may, each with where and how long. */
export function slowItems(projectDir, items) {
    const lines = checkLines(projectDir);
    return items.flatMap(({ name, moments }) => {
        const slow = overBudget(moments, lines.filter((line) => line.check === name));
        return slow === undefined ? [] : [{ name, ...slow }];
    });
}
/** Where a check stands, as a kind and in the report's words. */
function judged(findings, notes, falseAlarms, proof, slow) {
    if (proof !== undefined && "fails" in proof) {
        return { status: "broken", state: "fails its own example" };
    }
    if (slow !== undefined) {
        return { status: "slow", state: `over its time limit at ${slow.moment}` };
    }
    if (findings === 0 && notes === 0) {
        return { status: "silent", state: proof === undefined ? "never fired" : `never fired, proven able to fire on ${proof.provedOn}` };
    }
    return findings >= COUNT_AFTER && falseAlarms / findings > FALSE_ALARM_SHARE ? { status: "noisy", state: "below the bar" } : { status: "fine", state: "fine" };
}
function standingOf({ name, moments }, lines, proof, objections) {
    const own = lines.filter((line) => line.check === name);
    const fired = own.filter((line) => line.fired).length;
    const rule = catalogItem(catalogDir, name)?.kind === "rule";
    const findings = rule ? 0 : fired;
    const notes = rule ? fired : 0;
    const falseAlarms = own.filter((line) => line.letGo !== undefined).length + objections;
    const slow = overBudget(moments, own);
    const totalMs = own.reduce((sum, line) => sum + line.durationMs, 0);
    return {
        name,
        runs: moments.some(atEveryToolCall) ? undefined : own.length,
        findings,
        notes,
        falseAlarms,
        meanMs: own.length === 0 ? undefined : Math.round(totalMs / own.length),
        proof,
        ...judged(findings, notes, falseAlarms, proof, slow),
        slow,
    };
}
/**
 * Where each item that is on in the project stands, in the order of the items, by the project's check log, its faulty
 * examples and the user's objections.
 */
export function checkStandings(projectDir, items, objections) {
    const lines = checkLines(projectDir);
    const proofs = provenExamples(projectDir);
    return items.map((item) => standingOf(item, lines, proofs[item.name], objections.get(item.name) ?? 0));
}
/** A share in whole per cent. */
function percent(part, whole) {
    return whole === 0 ? "" : ` (${String(Math.round((part / whole) * 100))}%)`;
}
const HEADERS = ["Check", "Runs", "Findings", "Notes", "False alarms", "Time per run", "State"];
/** The refusals an agent reported as wrong and the user did not answer yet. */
const unanswered = (projectDir) => reportedRefusals(projectDir).filter(({ settled }) => settled === null);
/**
 * The report on the project's check log (decision-122): for each item that is on, its runs, findings, notes, false alarms with their
 * share, mean time per run and state. Columns are padded to their widest cell.
 */
export function checksReport(projectDir, objections) {
    const reported = unanswered(projectDir);
    const standings = checkStandings(projectDir, requireLock(projectDir).items, objections);
    const rows = standings.map((standing) => [
        standing.name,
        standing.runs === undefined ? "" : String(standing.runs),
        String(standing.findings),
        standing.notes === 0 ? "" : String(standing.notes),
        `${String(standing.falseAlarms)}${percent(standing.falseAlarms, standing.findings)}`,
        standing.meanMs === undefined ? "" : `${String(standing.meanMs)} ms`,
        standing.state,
    ]);
    const widths = HEADERS.map((header, column) => Math.max(header.length, ...rows.map((row) => (row[column] ?? "").length)));
    const line = (cells) => cells
        .map((cell, column) => cell.padEnd(widths[column] ?? 0))
        .join("  ")
        .trimEnd();
    return [
        `From ${LOG_PATH}. A note is a rule's text added for the agent, such as the reply rules; a rule finds nothing, so its notes are not findings. A false alarm is a finding the agent got past by taking the way out, or a line of Corrections that says the user called the check wrong. A check is over its time limit when its runs at a moment take longer on average than that moment's budget. A check is below the bar when more than ${String(FALSE_ALARM_SHARE * 100)}% of its findings are false alarms, counted after ${String(COUNT_AFTER)} findings. A check that runs before every action is logged only when it fires, so it shows no runs. Setup runs each check of the catalog on its faulty example, a known case of the fault it is there to find: a check that does not fire on it fails its own example.`,
        "",
        line(HEADERS),
        ...rows.map(line),
        ...(reported.length === 0
            ? []
            : [
                "",
                `Refusals an agent reported as wrong. Each counts as a false alarm once the user confirms it, on the dashboard or with \`sh ${START_SCRIPT} ${CHECKS_COMMAND} ${SETTLE_WORD} <id> --as wrong\`. Take --as right when the check was right.`,
                ...reported.map(({ id, check, refusedAt, reason }) => `${id}  ${check}, ${refusedAt}: ${reason}`),
            ]),
    ];
}
/**
 * Each item that is on, as `harness checks report --json` prints it: where it stands, what the catalog says of it, and
 * the Corrections lines that call it wrong; with the time each moment's checks may take together.
 */
export function checksRead(projectDir, objections, calledWrong) {
    const items = requireLock(projectDir).items;
    const reported = unanswered(projectDir);
    const standings = checkStandings(projectDir, items, objections);
    const checks = items.map((item, index) => {
        const standing = standings[index];
        if (standing === undefined) {
            throw new Error(`The check ${item.name} has no standing.`);
        }
        const entry = catalogItem(catalogDir, item.name);
        // An item the catalog does not hold is one the project added itself, with its own reason.
        const own = entry === undefined && item.reason !== undefined;
        return {
            name: item.name,
            layer: item.layer,
            moments: item.moments,
            kind: entry?.kind ?? (own ? "project check" : null),
            summary: entry?.summary ?? item.reason ?? null,
            reason: entry?.reason ?? null,
            example: entry?.example ?? null,
            runs: standing.runs ?? null,
            findings: standing.findings,
            notes: standing.notes,
            falseAlarms: standing.falseAlarms,
            falseAlarmLines: calledWrong(item.name),
            reported: reported.filter(({ check }) => check === item.name),
            meanMs: standing.meanMs ?? null,
            provedOn: standing.proof !== undefined && "provedOn" in standing.proof ? standing.proof.provedOn : null,
            failsExample: standing.proof !== undefined && "fails" in standing.proof ? standing.proof.fails : null,
            status: standing.status,
        };
    });
    return { checks, budgets: Object.fromEntries(Moment.options.map((moment) => [moment, budgetAt(moment)])) };
}
