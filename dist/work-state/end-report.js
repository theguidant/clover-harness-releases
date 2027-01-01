import { fitsPatterns } from "../files/patterns.js";
import { checkLines } from "../log/log.js";
import { TOO_LONG } from "../contracts/command.js";
/** The heading the harness's report starts with, below what the agent wrote in a final summary. */
const END_REPORT_HEADING = "## End report";
/** What the agent wrote in a final summary, without the harness's report below it. */
export function withoutEndReport(finalSummary) {
    const lines = finalSummary.split("\n");
    const start = lines.indexOf(END_REPORT_HEADING);
    return (start === -1 ? lines : lines.slice(0, start)).join("\n").trim();
}
/** The moments at which git runs the checks on a commit. */
const COMMIT_MOMENTS = ["at-commit", "commit-message"];
/** git writes a commit's time to the second, so its checks end before the second after it. */
const SECOND_MS = 1000;
/** The length of a time in ISO form up to its minutes, such as 2026-12-16T09:30. */
const MINUTES_LENGTH = 16;
/** Why a failing check let the agent finish, as the report says it (decision-61). */
const LET_GO_WORDS = {
    "after-three-blocks": "it failed, and let the agent finish after it had blocked three times in a row",
    "reason-given": "it failed, and let the agent finish because the agent gave its reason",
    "setup-mode": "it failed, and only warned because the project was in its setup mode",
};
/** How the agent gives its reason for changing a test that was there before the task: a line of a comment on the task. */
export const CHANGED_TEST_FORM = "Changed test <file>: <reason>";
/** A line in that form, with the file in backticks or without. */
const CHANGED_TEST_LINE = /^Changed test `?([^`]+?)`?: (.+)$/;
/** How the agent names what proves an acceptance criterion, by its number in the task: a test, or another proof. */
export const PROOF_FORM = "Proof of criterion <number>: <test or other proof>";
const PROOF_LINE = /^Proof of criterion (\d+): (.+)$/;
/** How the agent says why a task is done with a criterion not met, by its number in the task. */
export const OPEN_CRITERION_FORM = "Open criterion <number>: <why it stays open>";
export const OPEN_CRITERION_LINE = /^Open criterion (\d+): (.+)$/;
/** The reason for each criterion that stays open, by its number, from the comments of a task. */
export function openCriterionReasons(comments) {
    return latestIn({ comments: comments.map((text) => ({ text })) }, OPEN_CRITERION_LINE);
}
/** How the agent writes down what it assumed where the task does not say what the result should be (doc-69). */
export const ASSUMPTION_FORM = "Assumption: <what you assumed>";
export const ASSUMPTION_LINE = /^Assumption: (.+)$/;
/** How the agent lists an item of the spec, scratch or mockup a task is made from, by its number: "Item <number>: <what it asks>" (TASK-135). */
const ITEM_LINE = /^Item (\d+): (.+)$/;
/** How the agent says why an item is left out of the task, by its number. */
export const DROPPED_ITEM_FORM = "Dropped item <number>: <why>";
export const DROPPED_ITEM_LINE = /^Dropped item (\d+): (.+)$/;
/** How a criterion names the items it covers, at its end: "(items 1, 3)", or "(item 2)". */
export const COVERS_FORM = "(items 1, 3)";
const COVERS = /\(items? (\d+(?:\s*,\s*\d+)*)\)\s*$/;
/** The items listed on a task, in the order of their numbers. A newer line for the same number replaces an older one. */
export function sourceItems(task, comments = []) {
    const all = { comments: [...task.comments, ...comments.map((text) => ({ text }))] };
    const dropped = latestIn(all, DROPPED_ITEM_LINE);
    const covering = task.criteria.map(({ text }) => (COVERS.exec(text)?.[1] ?? "").split(",").map((number) => number.trim()));
    return [...latestIn(all, ITEM_LINE)]
        .map(([number, text]) => ({
        number,
        text,
        criteria: covering.flatMap((numbers, index) => (numbers.includes(number) ? [index + 1] : [])),
        dropped: dropped.get(number),
    }))
        .toSorted((one, other) => Number(one.number) - Number(other.number));
}
/** An item as the end report shows it: with its criteria, why it was dropped, or that nothing covers it. */
function itemLine({ number, text, criteria, dropped }) {
    const state = dropped === undefined ? (criteria.length === 0 ? "Covered by no criterion" : `Criteria: ${criteria.join(", ")}`) : `Dropped: ${dropped}`;
    return `- Item ${number}: ${text}. ${state}`;
}
/** The first line of the comment that keeps a task's criteria as they were when it was started (TASK-134). */
const STARTED_WITH = "Criteria when the task was started:";
/** The comment that keeps a task's criteria as they were when it was started, one line each after a dash. */
export function startedWithText(criteria) {
    return [STARTED_WITH, ...criteria.map(({ text }) => `- ${text}`)].join("\n");
}
/** A task's criteria as they were when it was started, from the first comment that keeps them. Nothing when none does. */
function startedWith(task) {
    const kept = task.comments.find(({ text }) => text.startsWith(STARTED_WITH));
    return kept?.text
        .split("\n")
        .slice(1)
        .flatMap((line) => (line.startsWith("- ") ? [line.slice(2)] : []));
}
/** The criteria removed and added since the task was started. A reworded criterion is one of each. */
function changedCriteria(task) {
    const before = startedWith(task);
    if (before === undefined) {
        return [];
    }
    const now = task.criteria.map(({ text }) => text);
    return [
        ...before.filter((text) => !now.includes(text)).map((text) => `Criterion removed after the task was started: ${text}`),
        ...now.filter((text) => !before.includes(text)).map((text) => `Criterion added after the task was started: ${text}`),
    ];
}
/** How the agent gives the source of a fact or number a document states (doc-69). */
export const SOURCE_FORM = "Source of <fact>: <source>";
const SOURCE_LINE = /^Source of (.+?): (.+)$/;
/** How the agent says why a fault the tests miss does not matter, by the place of the fault (decision-116). */
export const SURVIVOR_FORM = "Survivor <file>:<line>: <reason>";
const SURVIVOR_LINE = /^Survivor `?([^`]+?:\d+)`?: (.+)$/;
/** The reason for each fault the tests miss, by its file and line, from the comments of a task. */
export function survivorReasons(comments) {
    return latestIn({ comments: comments.map((text) => ({ text })) }, SURVIVOR_LINE);
}
/** Whether a commit's message starts with the task's number, as every commit of a task does. */
export function isOf(task, commit) {
    return commit.subject === task.id || commit.subject.startsWith(`${task.id} `);
}
/** A time in the log or of git, in milliseconds. */
const at = (time) => Date.parse(time);
/** A time as the report shows it: to the minute, in UTC. */
function shown(time) {
    return `${new Date(time).toISOString().slice(0, MINUTES_LENGTH).replace("T", " ")} UTC`;
}
/**
 * The checks that passed at a commit, by name. Each check's last run at a commit between the commit before it and the
 * commit itself is the run that let it in. A run that blocked, and was not run again, did not pass.
 */
function passedAt({ commit, before }, lines) {
    const start = before === undefined ? -Infinity : at(before.time) + SECOND_MS;
    const end = at(commit.time) + SECOND_MS;
    const last = new Map();
    for (const line of lines) {
        if (COMMIT_MOMENTS.includes(line.moment) && at(line.time) >= start && at(line.time) < end) {
            last.set(line.check, line);
        }
    }
    return [...last.values()].filter((line) => !line.blocked).map((line) => line.check).toSorted();
}
/** Each line of the task's comments that fits the pattern, as what its pattern matched, oldest first. */
function linesIn(task, pattern) {
    return task.comments.flatMap((comment) => comment.text.split("\n").flatMap((line) => {
        const found = pattern.exec(line.trim());
        return found === null ? [] : [found.slice(1)];
    }));
}
/** What each line of a form says, by its first part. A later line for the same first part replaces an earlier one. */
function latestIn(task, pattern) {
    return new Map(linesIn(task, pattern).flatMap(([key, value]) => (key === undefined || value === undefined ? [] : [[key, value]])));
}
/**
 * The tests the task's commits changed that were there before its first commit (doc-69), each with the agent's reason.
 * A test is a file that fits one of `testFiles`. A test the task added and then changed was not there before it.
 */
function changedTests(versionControl, projectDir, task, commits, testFiles) {
    const before = commits[0]?.before;
    if (before === undefined) {
        return [];
    }
    const reasons = latestIn(task, CHANGED_TEST_LINE);
    const tests = [...new Set(commits.flatMap(({ files }) => files))].filter((file) => fitsPatterns(file, testFiles));
    return versionControl
        .heldAt(projectDir, before, tests)
        .toSorted()
        .map((file) => `Changed test \`${file}\`: ${reasons.get(file) ?? "no reason given."}`);
}
/** How many of the faults planted in the task's code its tests found, when a check planted any (decision-116). */
function plantedIn({ planted, caught }) {
    return planted === undefined || planted === 0 || caught === undefined ? "" : ` Its tests found ${String(caught)} of ${String(planted)} planted faults.`;
}
/**
 * What the checks that ran before the task was marked Done came to: the last run of each. One that passed is proof.
 * One that ran out of time was skipped, and so was each fault the tests miss that the agent gave a reason for.
 */
function beforeDone(task, lines) {
    const runs = [...new Map(lines.filter((line) => line.task === task.id).map((line) => [line.check, line])).values()];
    const passed = runs.filter((line) => !line.blocked && !line.rules.includes(TOO_LONG));
    return {
        proof: passed.map((line) => `Before Done: passed ${line.check}.${plantedIn(line.facts)}`),
        skipped: [
            ...runs.filter((line) => line.rules.includes(TOO_LONG)).map((line) => `Before Done: ${line.check} ran out of time and did not finish.`),
            ...[...survivorReasons(task.comments.map(({ text }) => text))].map(([place, reason]) => `Fault no test finds, \`${place}\`: ${reason}`),
        ],
    };
}
/** A list in the report, or what it says when the list is empty. */
function listOr(items, none) {
    return items.length === 0 ? none : items.map((item) => `- ${item}`).join("\n");
}
/**
 * The end report of a task that has just been marked Done (decision-101, decision-133). It is built from the harness's
 * own records: the task in the work state, the commits whose message starts with its number, and the check log.
 * `sessions` are the agent's sessions that worked on the task, each with the time from which its log lines count.
 * `testFiles` are the patterns of the files that hold tests, in every language the catalog knows.
 */
export function endReport(versionControl, projectDir, task, sessions, testFiles) {
    const lines = checkLines(projectDir);
    const all = versionControl.commits(projectDir);
    const commits = all.flatMap((commit, index) => (isOf(task, commit) ? [{ commit, before: all[index + 1], files: versionControl.filesOf(projectDir, commit) }] : [])).toReversed();
    const proof = commits.map((taskCommit) => {
        const passed = passedAt(taskCommit, lines);
        const checks = passed.length === 0 ? "No run of its checks is in this machine's log." : `Passed ${passed.join(", ")}.`;
        const changed = taskCommit.files.length === 0 ? "No file changed." : `Files changed: ${taskCommit.files.join(", ")}.`;
        return `\`${taskCommit.commit.hash}\`: ${checks} ${changed}`;
    });
    const weakened = lines.flatMap((line) => {
        const since = line.session === undefined ? undefined : sessions.get(line.session);
        return line.letGo === undefined || since === undefined || at(line.time) < since ? [] : [`${shown(line.time)}, ${line.check}: ${LET_GO_WORDS[line.letGo]}.`];
    });
    const before = beforeDone(task, lines);
    const proofs = latestIn(task, PROOF_LINE);
    const reasons = latestIn(task, OPEN_CRITERION_LINE);
    const criteria = task.criteria.map((criterion, index) => ({ ...criterion, proof: proofs.get(String(index + 1)), why: reasons.get(String(index + 1)) }));
    const open = [
        ...criteria.filter((criterion) => !criterion.checked).map(({ text, why }) => `Not ticked: ${text}${why === undefined ? "" : `. Why: ${why}`}`),
        ...criteria.filter((criterion) => criterion.proof === undefined).map((criterion) => `No proof named: ${criterion.text}`),
    ];
    const assumed = linesIn(task, ASSUMPTION_LINE).flatMap(([assumption]) => (assumption === undefined ? [] : [`- Assumed: ${assumption}`]));
    const items = sourceItems(task);
    const sourced = [...latestIn(task, SOURCE_LINE)].map(([fact, source]) => `Source of ${fact}: ${source}. Not checked by a program.`);
    return [
        END_REPORT_HEADING,
        "Built by the harness when the task was marked Done.",
        "### Asked",
        `${task.id} - ${task.title}`,
        criteria.length === 0 ? "No acceptance criteria." : criteria.map(({ checked, text, proof }) => `- [${checked ? "x" : " "}] ${text}${proof === undefined ? "" : `. Proof: ${proof}`}`).join("\n"),
        ...(assumed.length === 0 ? [] : [assumed.join("\n")]),
        ...(items.length === 0 ? [] : [items.map(itemLine).join("\n")]),
        "### Done",
        listOr(commits.map(({ commit }) => `\`${commit.hash}\` ${commit.subject}`), `No commit's message starts with ${task.id}.`),
        "### Proof",
        listOr([...proof, ...before.proof, ...sourced], "No commit, so nothing was checked at one."),
        "### Weakened or skipped",
        listOr([...weakened, ...before.skipped, ...changedTests(versionControl, projectDir, task, commits, testFiles), ...changedCriteria(task)], "Nothing."),
        "### Open",
        listOr(open, "Nothing."),
    ].join("\n\n");
}
