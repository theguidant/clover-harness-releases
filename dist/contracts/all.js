import { Answer, CheckResult } from "./answer.js";
import { CatalogItem, CombinedItem, Template } from "./catalog.js";
import { NeutralEvent } from "./event.js";
import { Lock } from "./lock.js";
import { LogLine } from "./log-line.js";
import { ProjectChecks } from "./project-checks.js";
import { Question, QuestionEntry } from "./question.js";
import { Answers, GivenAnswers, Settings } from "./settings.js";
import { ProgramPin } from "./tool-pin.js";
/** Every contract by the name of its JSON Schema file. */
export const contracts = new Map([
    ["answer", Answer],
    ["catalog-item", CatalogItem],
    ["check-result", CheckResult],
    ["combined-item", CombinedItem],
    ["answers", Answers],
    ["event", NeutralEvent],
    ["given-answers", GivenAnswers],
    ["lock", Lock],
    ["log-line", LogLine],
    ["program-pin", ProgramPin],
    ["project-checks", ProjectChecks],
    ["question", Question],
    ["question-entry", QuestionEntry],
    ["settings", Settings],
    ["template", Template],
]);
