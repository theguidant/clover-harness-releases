import { z } from "zod";
import { loadCatalog } from "../catalog/catalog.js";
import { isOff, switchedOff } from "../combine/combine.js";
import { AskedQuestion } from "../contracts/question.js";
import { GivenAnswers } from "../contracts/settings.js";
import { proveExamples } from "../explain/examples.js";
import { explain } from "../explain/explain.js";
import { CHANGE_OPTION, CHECKS_OPTION, DEFAULTS_OPTION, ONLY_THE_USER, optionOf } from "../invocation/invocation.js";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
import { requireLock } from "../lock/lock.js";
import { registerProject } from "../projects/projects.js";
import { AskedAnswer, askedQuestions, questionLines, questionsFor, resolveAnswers, shownAnswer } from "../questions/questions.js";
import { AnsweredQuestion, answeredQuestions, openQuestions, setup, SetupReport } from "../setup/setup.js";
import { verify } from "../verify/verify.js";
import { changing, Project, reading } from "./context.js";
/** What a run of setup is given: the answers, and whether a changed answer or a changed check of the project may be taken in. */
const SetupInput = Project.extend({
    answers: GivenAnswers.default({}).describe("Answers to setup questions, by question name"),
    changeSettings: z.boolean().default(false).describe("Let an answer change in a project that is already set up"),
    changeChecks: z.boolean().default(false).describe("Take in a change to the project's own checks"),
    defaults: z.boolean().default(false).describe("Take the default for every question of a first setup that has no answer"),
});
function requestOf({ answers, changeSettings, changeChecks }) {
    return { given: answers, change: changeSettings, changeChecks };
}
/** Refuses a change of settings or checks that no person accepts: an agent cannot accept a change it made itself (decision-96). */
function onlyAPersonAccepts({ changeSettings, changeChecks }, { caller }) {
    const accepting = [...(changeSettings ? [CHANGE_OPTION] : []), ...(changeChecks ? [CHECKS_OPTION] : [])].map((option) => `--${option}`);
    if (accepting.length > 0 && caller !== "person") {
        const were = accepting.length === 1 ? "was given" : "were given";
        throw new Error(`${accepting.join(" and ")} ${were} in a run with no terminal to type in. ${ONLY_THE_USER}`);
    }
}
/** The questions this run of setup leaves open, without those only a part of the harness uses that the answers turn off. */
function stillOpen(input, { harness, wiring }) {
    const catalog = loadCatalog(harness.catalogDir);
    const off = switchedOff(resolveAnswers(questionsFor(catalog, wiring), input.answers));
    return openQuestions(input.project, harness, wiring, requestOf(input)).filter(({ question: { belongsTo } }) => belongsTo === undefined || !isOff(belongsTo, catalog, off));
}
/**
 * Stops a first setup that was not given every answer, unless it was told to take the defaults. Later only the user can
 * change an answer, so an agent that sets a project up has to ask them first.
 */
function everyQuestionAnswered(input, context) {
    const open = input.defaults || input.changeSettings ? [] : stillOpen(input, context);
    if (open.length > 0) {
        const lines = open.flatMap(({ question, current }) => ["", `${question.name}: ${questionLines(question).join("\n")}`, `  Default: ${shownAnswer(current)}`]);
        throw new Error([
            "Setup needs the user's answers first: later only the user can change them. Ask the user these questions, then run setup again with each answer as an option,",
            `such as --${optionOf("criticalActions")} for criticalActions. --${DEFAULTS_OPTION} takes the default for each question left out.`,
            ...lines,
        ].join("\n"));
    }
}
/** A run of setup, as the operation and accepting a change to the checks make it. */
export function runSetup(given, context) {
    const input = SetupInput.parse(given);
    onlyAPersonAccepts(input, context);
    everyQuestionAnswered(input, context);
    const { harness, wiring } = context;
    const report = setup(input.project, harness, wiring, requestOf(input));
    // The global view of the interface lists every project set up on this machine (TASK-63.7).
    registerProject(harness.sharedDir, input.project, new Date(), wiring.versionControl.mainFolder(input.project));
    // Each run of setup proves the checks again on their faulty examples, so a change of the checks or of the harness is proved too.
    proveExamples(input.project, requireLock(input.project).items, { harness, wiring });
    return report;
}
export const setupOperations = {
    questions: reading
        .output(z.array(AskedQuestion))
        .meta({ description: "The setup questions, their choices and defaults" })
        .handler(({ context: { harness, wiring } }) => askedQuestions(questionsFor(loadCatalog(harness.catalogDir), wiring))),
    open: changing
        .output(z.array(z.object({ question: AskedQuestion, current: AskedAnswer })))
        .meta({ description: "The setup questions a run of setup would ask, with the answer each holds now" })
        .input(SetupInput)
        .handler(({ input, context: { harness, wiring } }) => openQuestions(input.project, harness, wiring, requestOf(input))),
    run: changing
        .output(SetupReport)
        .meta({ description: "Put every harness file of the project right; changes nothing that is already right" })
        .input(SetupInput)
        .handler(({ input, context }) => runSetup(input, context)),
    verify: reading
        .output(z.object({ right: z.boolean(), problems: z.array(z.string()), version: z.string() }))
        .meta({ description: "Whether setup would change anything: each problem, and the version of the harness that runs here" })
        .input(Project)
        .handler(({ input, context: { harness, wiring } }) => {
        const problems = verify(input.project, harness, wiring);
        return { right: problems.length === 0, problems, version: harness.version };
    }),
    settings: reading
        .output(z.array(AnsweredQuestion))
        .meta({ description: "Every setup question with this project's answer" })
        .input(Project)
        .handler(({ input, context: { harness, wiring } }) => {
        const { answered, problem } = answeredQuestions(input.project, questionsFor(loadCatalog(harness.catalogDir), wiring));
        if (answered === undefined) {
            throw new Error(`${problem ?? "This project is not set up yet."} Run ${SETUP_AS_TYPED} to put this right.`);
        }
        return answered;
    }),
    explain: reading
        .output(z.array(z.string()))
        .meta({ description: "What is on in this project, and why, line by line" })
        .input(Project)
        .handler(({ input, context: { harness } }) => explain(input.project, loadCatalog(harness.catalogDir))),
};
