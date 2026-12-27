import { mutationTests } from "./mutation/mutation-tests.js";
import { away } from "./away.js";
import { builtFor } from "./built-for.js";
import { codeReminder } from "./code-reminder.js";
import { mirror } from "./mirror.js";
import { progressReminder } from "./progress-reminder.js";
import { runGroup, runProgram } from "../tools/run.js";
import { addText } from "./add-text.js";
import { agentHooks } from "./agent-hooks.js";
import { betterleaks } from "./betterleaks.js";
import { blockNoVerify } from "./block-no-verify.js";
import { commandOnFiles } from "./command-on-files.js";
import { proseFiles } from "./prose-files.js";
import { prose } from "./prose.js";
import { requiredSkill } from "./required-skill.js";
import { researchDocument } from "./research-document.js";
import { secretScan } from "./secret-scan.js";
import { setupState } from "./setup-state.js";
import { sideChats } from "./side-chat.js";
import { skipGuard } from "./skip-guard.js";
import { subAgentGate } from "./sub-agent-gate.js";
import { vale } from "./vale.js";
import { userTasks } from "./user-tasks.js";
import { workState } from "./work-state.js";
import { workStateFiles } from "./work-state-files.js";
import { rulesFile } from "./rules-file.js";
import { rulesText } from "./rules-text.js";
import { corrections } from "./corrections.js";
import { questions } from "./questions.js";
import { criticalActions } from "./critical-actions.js";
import { rulesSize } from "./rules-size.js";
import { firstTask } from "./first-task.js";
import { ownChecks } from "./own-checks.js";
import { folderMap } from "./folder-map.js";
/** The secret scan, with Betterleaks as its scanner. */
const scanner = betterleaks(runProgram, process.env);
const secrets = secretScan(scanner);
/** The guard against skipping the checks at a commit, with block-no-verify as its reader of commands. */
const skipping = skipGuard(blockNoVerify(runProgram, process.env));
/** The wording checks, on a reply and on files, with Vale as their linter. */
const linter = vale(runProgram, process.env);
/** A command of the project's on its files, started like every other program and in the environment the harness was started in. */
const projectCommand = commandOnFiles(runProgram, process.env);
const projectMutation = mutationTests(runGroup, process.env);
/** Every check a catalog item can run. A new check is one line here. */
const checks = new Map([addText, agentHooks, away, builtFor, codeReminder, corrections, projectMutation, criticalActions, firstTask, folderMap, mirror(scanner), ownChecks, progressReminder, projectCommand, prose(linter), proseFiles(linter), questions, requiredSkill, researchDocument, rulesFile, rulesSize, rulesText, secrets, setupState, sideChats, skipping, subAgentGate, userTasks, workState, workStateFiles].map((check) => [check.name, check]));
export function checkFor(name) {
    const check = checks.get(name);
    if (check === undefined) {
        throw new Error(`There is no check named "${name}".`);
    }
    return check;
}
