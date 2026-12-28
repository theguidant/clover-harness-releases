import { z } from "zod";
import { isDeepStrictEqual } from "node:util";
import { switchedOff, takesProjectChecks } from "../combine/combine.js";
import { loadCatalog } from "../catalog/catalog.js";
import { ChoicesAnswer, OffAnswer, OneAnswer, Question } from "../contracts/question.js";
import { StoredAnswers } from "../contracts/settings.js";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fitTo, writeJson } from "../files/json.js";
import { readNote, stateFile } from "../state/state-file.js";
import { requireProject } from "../files/project-files.js";
import { CHANGE_OPTION, ONLY_THE_USER } from "../invocation/invocation.js";
import { SETUP_MODE_AS_TYPED, SAMPLE_AS_TYPED } from "../invocation/start-script.js";
import { lastLock, LOCK_PATH } from "../lock/lock.js";
import { apply, Change, inTheWay, leftBehindNote } from "../plan/compare.js";
import { keep, stuck } from "../conditions/condition.js";
import { differenceFor } from "../plan/plan.js";
import { olderChecks, sampleFor, tryReadyChecks } from "../project-checks/try-checks.js";
import { checksDifference, itemsIn, notTakenIn, PROJECT_CHECKS_PATH, projectChecks, projectItemsOf } from "../project-checks/project-checks.js";
import { AnswerValue, answerOf, askedQuestions, fitStored, questionsFor, resolveAnswers, shownAnswer, } from "../questions/questions.js";
import { sealedSettings, SETTINGS_PATH } from "../settings/settings.js";
import { hadWork } from "../setup-mode/setup-commit.js";
export const SetupReport = z.object({
    /** What setup did to files, file by file. Empty when every file was already right. */
    changes: z.array(z.object({ path: z.string(), change: Change })),
    /** What setup did besides writing files, such as installing git's hooks. Empty when all of it was already right. */
    alsoDone: z.array(z.string()),
    /** Each thing that is on but that an agent has no way to do. */
    cannotExpress: z.array(z.string()),
    /** Anything else the person running setup should know. */
    notes: z.array(z.string()),
});
/**
 * The answers the project is set up with. The lock holds what setup was last run with.
 * Without a lock it can trust, the settings file counts, and only while its fingerprint still fits its answers.
 * When neither can tell, setup never falls back on the defaults by itself:
 * the answers have to be given again, which the request must allow.
 */
function knownAnswers(projectDir, previous, change) {
    if (previous.lock !== undefined) {
        return {
            answers: StoredAnswers.parse(previous.lock.settings),
            note: undefined,
        };
    }
    const file = sealedSettings(projectDir);
    if (file.settings !== undefined) {
        return { answers: StoredAnswers.parse(file.settings), note: undefined };
    }
    const gone = previous.problem === undefined ? undefined : `${SETTINGS_PATH} is missing.`;
    const lost = file.problem ?? gone;
    if (lost === undefined) {
        return { answers: undefined, note: undefined };
    }
    if (change) {
        return { answers: undefined, note: `${lost} Setup wrote it from the answers given now.` };
    }
    throw new Error([
        ...told(previous.problem),
        lost,
        "So setup cannot tell which answers this project was set up with.",
        `To give them again, setup is run with the answers and --${CHANGE_OPTION}. ${ONLY_THE_USER}`,
    ].join("\n"));
}
/** A sentence as a list, empty when there is nothing to say. */
function told(sentence) {
    return sentence === undefined ? [] : [sentence];
}
/** What setup knows before it does anything: what it last wrote, the catalog, its questions, and the answers the project has so far. */
function startingPoint(projectDir, harness, wiring, change) {
    const previous = lastLock(projectDir);
    const catalog = loadCatalog(harness.catalogDir);
    const { answers: stored, note } = knownAnswers(projectDir, previous, change);
    const questions = questionsFor(catalog, wiring);
    const fitted = stored === undefined ? undefined : fitStored(questions, stored);
    return { previous, catalog, known: fitted?.answers, fitted, note, questions };
}
/** What a move to this version changed in the project's answers: the settings it did not have yet, and the choices that are gone. */
function answersMoved({ added, gone }, answers) {
    const now = (question) => shownAnswer(answers[question.name] ?? question.default);
    const news = added.map((question) => `${question.label}: ${now(question)}`).join("; ");
    return [
        ...(added.length === 0 ? [] : [`New settings, each with the value it got: ${news}. To change one, setup is run with --${CHANGE_OPTION}. ${ONLY_THE_USER}`]),
        ...gone.map(({ question, values }) => `No longer a choice, so left out: ${values.join(", ")} (${question.label}, now ${now(question)}).`),
    ];
}
/** What the answer to each kind of question asked of a person looks like. */
const ANSWER_SHAPES = { choices: ChoicesAnswer, one: OneAnswer, switches: OffAnswer };
/**
 * The questions a person should be asked: none once the project is set up, unless an answer may change
 * and the command gives none, as `git config` changes the one value it is given.
 * A question already answered is not asked.
 */
export function openQuestions(projectDir, harness, wiring, { given, change }) {
    const { questions, known } = startingPoint(projectDir, harness, wiring, change);
    if (known !== undefined && (!change || Object.keys(given).length > 0)) {
        return [];
    }
    const current = resolveAnswers(questions, known ?? {});
    return askedQuestions(questions).flatMap((question) => {
        if (given[question.name] !== undefined) {
            return [];
        }
        const source = `The answer to "${question.name}"`;
        const now = current[question.name];
        return [{ question, current: fitTo(now, ANSWER_SHAPES[question.answer], source) }];
    });
}
/** Why setup will not go on. Without a lock it cannot say that it did not write a file, only that it cannot tell. */
function refusal(foreign, lockProblem) {
    if (lockProblem === undefined) {
        return foreign.map(inTheWay).join("\n");
    }
    return [
        lockProblem,
        `So setup cannot tell whether it wrote: ${foreign.join(", ")}.`,
        `Put ${LOCK_PATH} back as it was, or move those files away, then run setup again.`,
    ].join("\n");
}
/**
 * Brings the project to the state its answers describe, and changes nothing that is already right.
 * A missing file is created, a file that differs is put right, a file that is no longer needed is removed.
 * In a file the project also writes in, only the harness's part is touched.
 * What must hold besides the files, such as git's hooks being installed, is put right after the files.
 * Setup writes nothing when a file is in the way or cannot be read, or when it can see beforehand
 * that something is wrong that only a person can put right.
 * The answers are given on the first run. After that they change only when the request says so.
 * The project's own checks are the ones its file holds. A file that holds other checks than the last setup took in
 * stops setup, unless the request says the change may be taken in.
 */
export function setup(projectDir, harness, wiring, request = { given: {}, change: false, changeChecks: false }) {
    requireProject(projectDir);
    const { previous, catalog, known, fitted, note, questions } = startingPoint(projectDir, harness, wiring, request.change);
    // A project set up before a question was added gets its default for it, which is no change of answer.
    const complete = known === undefined ? undefined : resolveAnswers(questions, known);
    const answers = resolveAnswers(questions, { ...known, ...request.given });
    if (complete !== undefined &&
        !request.change &&
        !isDeepStrictEqual(answers, complete)) {
        throw new Error(`This project is already set up, with other answers than the ones given now. ` +
            `To change an answer, setup is run with --${CHANGE_OPTION}. ${ONLY_THE_USER}`);
    }
    const written = projectChecks(projectDir);
    if ("problem" in written) {
        throw new Error(written.problem);
    }
    // While the project's own checks are switched off none is on, so there is none to take in. Switching them on takes them in.
    const wanted = takesProjectChecks(catalog, switchedOff(answers));
    const takenIn = projectItemsOf(previous.lock?.items ?? []);
    // A project with no checks file gets the ready-made checks that pass, with no command from the user (TASK-115). Only one
    // that never took checks in, as setup can tell: else a deleted file would swap the user's checks for these unasked.
    const untouched = previous.problem === undefined && takenIn.length === 0;
    const ready = wanted && untouched ? readyChecksFor(projectDir, harness, wiring) : undefined;
    const projectItems = ready?.file === undefined ? written.items : itemsIn(ready.file);
    const switchedOn = wanted && complete !== undefined && !takesProjectChecks(catalog, switchedOff(complete));
    const newChecks = wanted ? checksDifference(takenIn, projectItems) : [];
    if (newChecks.length > 0 && !request.changeChecks && !switchedOn && ready?.file === undefined) {
        // Without a lock it can trust, setup cannot say that the file changed, only that it cannot tell.
        const cannotTell = previous.problem === undefined ? [] : [previous.problem, "So setup cannot tell which checks it took in."];
        throw new Error([...cannotTell, notTakenIn(newChecks), ONLY_THE_USER].join("\n"));
    }
    // Only the first setup of a project starts the mode, and only when there is something to bring in line (decision-164).
    const starts = previous.lock === undefined && known === undefined && hadWork(wiring.versionControl, projectDir);
    const mode = starts ? { setupMode: { since: new Date().toISOString() } } : {};
    const { plan, steps, foreign, unreadable, leftBehind, lock } = differenceFor({ projectDir, harness, wiring, catalog, answers, projectItems, ...mode }, previous.lock);
    if (unreadable.length > 0) {
        throw new Error(unreadable.join("\n"));
    }
    if (foreign.length > 0) {
        throw new Error(refusal(foreign, previous.problem));
    }
    const beyondSetup = stuck(plan.conditions, projectDir);
    if (beyondSetup.length > 0) {
        throw new Error(beyondSetup.join("\n"));
    }
    const changes = [
        ...steps.flatMap((step) => apply(projectDir, step)),
        ...(ready?.file === undefined ? [] : apply(projectDir, { path: PROJECT_CHECKS_PATH, wanted: ready.file, change: "created" })),
    ];
    if (ready !== undefined) {
        rememberTried(projectDir, ready);
    }
    const alsoDone = keep(plan.conditions, projectDir);
    wiring.runner.letUnreached(projectDir, lock.setupMode !== undefined);
    return {
        changes,
        alsoDone,
        cannotExpress: plan.cannotExpress,
        notes: [
            ...(starts ? [`The project has work from before the harness, so its setup mode is on: most checks warn and do not refuse. ${SETUP_MODE_AS_TYPED} shows what is left, and ends the mode once nothing is.`] : []),
            ...told(previous.problem).map((problem) => `${problem} Setup wrote ${LOCK_PATH} again.`),
            ...told(note),
            ...(fitted === undefined ? [] : answersMoved(fitted, answers)),
            ...(ready === undefined ? [] : [readyNote(ready)]),
            ...(newChecks.length === 0 || ready?.file !== undefined ? [] : [`Took in the project's own checks from ${PROJECT_CHECKS_PATH}: ${newChecks.join(", ")}.`]),
            ...olderChecksNote(olderChecks(projectDir, projectItems, harness.catalogDir, wiring.versionControl)),
            ...leftBehind.map(leftBehindNote),
        ],
    };
}
/** The ready-made checks setup tried in a project, kept so it tries them again only when they are other ones. */
const triedFile = (projectDir) => stateFile(projectDir, "ready-checks-tried.json");
const Tried = z.object({ sample: z.string() });
/**
 * The ready-made checks that pass, in a project with no checks file: tried now, unless the same ones were tried before and
 * none passed. Nothing when the project has the file, none fits, or the same were tried.
 */
function readyChecksFor(projectDir, harness, wiring) {
    // Outside a git repository there are no project files to try them on; setup's condition on the repository asks for one first.
    const inRepository = wiring.versionControl.uncommittedCount(projectDir) !== undefined;
    if (!inRepository || existsSync(join(projectDir, PROJECT_CHECKS_PATH))) {
        return undefined;
    }
    const before = readNote(triedFile(projectDir), Tried)?.sample;
    return before === sampleFor(projectDir, harness.catalogDir, wiring.versionControl) ? undefined : tryReadyChecks(projectDir, { harness, wiring });
}
function rememberTried(projectDir, { sample }) {
    writeJson(triedFile(projectDir), { sample });
}
/** What setup says of the ready-made checks it tried: those it added, and why it left the others out. */
function readyNote({ kept, leftOut }) {
    const left = leftOut.length === 0 ? "" : ` Left out: ${leftOut.join(" ")}`;
    return kept.length === 0
        ? `No ready-made check passed, so none was added.${left}`
        : `Added the ready-made checks that passed to ${PROJECT_CHECKS_PATH}: ${kept.join(", ")}.${left}`;
}
/** What setup says of the project's own checks that are an earlier form of a ready-made one. Only the user changes them. */
function olderChecksNote(names) {
    return names.length === 0
        ? []
        : [`${PROJECT_CHECKS_PATH} holds an earlier form of a ready-made check: ${names.join(", ")}. At a commit it runs all tests. The one ${SAMPLE_AS_TYPED} prints now runs only the tests the change can break there, and all of them before a task is Done. Offer the user to change it.`];
}
/** A setup question with the project's answer to it. */
export const AnsweredQuestion = z.intersection(Question, z.object({ current: AnswerValue }));
/**
 * Each setup question with the project's answer: the one it gave, or the default for a question added since it was set up.
 * Nothing when the project is not set up, and why not when its settings do not count.
 */
export function answeredQuestions(projectDir, questions) {
    const { settings, problem } = sealedSettings(projectDir);
    if (settings === undefined) {
        return { answered: undefined, problem };
    }
    const stored = fitStored(questions, settings).answers;
    return {
        answered: questions.map((question) => ({ ...question, current: answerOf(question, stored[question.name] ?? question.default) })),
        problem: undefined,
    };
}
