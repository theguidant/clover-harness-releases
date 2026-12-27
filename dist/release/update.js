import { spawn } from "node:child_process";
import { homedir } from "node:os";
import { addCommand, updateCommand } from "../invocation/add-script.js";
import { PROJECT_OPTION, SETUP_COMMAND } from "../invocation/invocation.js";
import { versionOf } from "../lock/lock.js";
import { packageNameIn } from "../package.js";
import { holdsPackage } from "../plan/plan.js";
import { knownProjects } from "../projects/projects.js";
/** Fetching a version and the tools it pins can take minutes on a slow line. Far past this, it is stuck. */
const UPDATE_TIME_MS = 10 * 60_000;
/** Runs a program beside this program, with nothing on its input, and gives how it ended and what it printed. */
const runAside = (program, args, cwd) => new Promise((ended, failed) => {
    const running = spawn(program, args, { cwd, stdio: ["ignore", "pipe", "pipe"], timeout: UPDATE_TIME_MS });
    const printed = [];
    for (const stream of [running.stdout, running.stderr]) {
        stream.setEncoding("utf8").on("data", (text) => {
            printed.push(text);
        });
    }
    running.once("error", failed);
    running.once("close", (code) => {
        ended({ code, said: printed.join("").trim() });
    });
});
/** What a program that failed printed, or that it said nothing. */
function failedSaying(said) {
    return said === "" ? "It was stopped before it said why." : `It said:\n${said}`;
}
/** Runs a line of shell beside this program, and gives what it printed. */
async function runLine(line, cwd, refusal) {
    const { code, said } = await runAside("sh", ["-c", line], cwd);
    if (code !== 0) {
        throw new Error(`${refusal} ${failedSaying(said)}`);
    }
    return said;
}
/** Puts the newest release in a project, with the line a person copies to add the harness. The project keeps its settings. */
export function updateProject(projectDir, releases) {
    return runLine(addCommand(releases), projectDir, `The newest release could not be put in ${projectDir}.`);
}
/** Puts the newest release on this machine, for the dashboard and the app, and has it update every project on the machine. */
export function updateEverything(releases) {
    return runLine(updateCommand(releases), homedir(), "The newest release could not be put on this machine.");
}
/**
 * Runs this version's setup in every project on the machine's list, one after the other, so one command moves them all
 * (TASK-113). Each keeps its settings. A project whose folder is gone is skipped, and so is the harness's own repository,
 * which runs the program it builds. Setup changes the project's harness files, which the project commits.
 */
export async function updateEveryProject(harness, run = runAside) {
    const harnessPackage = packageNameIn(harness.packageDir);
    const updated = [];
    for (const { dir, name, present } of knownProjects(harness.sharedDir)) {
        if (!present) {
            updated.push({ project: name, outcome: "skipped", text: `${name}: skipped, its folder ${dir} is gone.` });
        }
        else if (holdsPackage(dir, harnessPackage)) {
            updated.push({ project: name, outcome: "skipped", text: `${name}: skipped, it builds the harness and runs its own build.` });
        }
        else {
            const before = versionOf(dir);
            const { code, said } = await run(harness.nodeFile, [harness.cliFile, SETUP_COMMAND, `--${PROJECT_OPTION}`, dir], dir);
            updated.push(code === 0
                ? { project: name, outcome: "updated", text: `${name}: on ${harness.version} now${before === undefined || before === harness.version ? "" : `, from ${before}`}.` }
                : { project: name, outcome: "failed", text: `${name}: setup failed. ${failedSaying(said)}` });
        }
    }
    return updated;
}
