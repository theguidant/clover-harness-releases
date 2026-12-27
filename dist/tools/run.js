import { spawnSync } from "node:child_process";
import { delimiter, dirname } from "node:path";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
import { counted } from "../files/words.js";
/** What to do when a tool's program did not answer or did not finish. Said the same way wherever that happens. */
export const TRY_AGAIN = `Try again; if it happens again, run ${SETUP_AS_TYPED}.`;
/** A program that could not be run to its end: it did not start, did not finish within its time limit, or printed more than the harness takes in. */
export class ProgramFault extends Error {
    /** True when the program printed more than the harness takes in. */
    tooMuch;
    /** True when the program did not finish within its time limit. */
    tooLong;
    constructor(message, options) {
        super(message, options);
        this.tooMuch = options?.tooMuch === true;
        this.tooLong = options?.tooLong === true;
    }
}
/** The system's name for what went wrong when a program was started, such as ENOBUFS. */
function codeOf(error) {
    return "code" in error ? error.code : undefined;
}
/** How a program ended, for a message when it printed nothing: "ended with exit status 2", or "was stopped by signal SIGKILL". */
export function endingOf(run) {
    return run.signal === null ? `ended with exit status ${String(run.status)}` : `was stopped by signal ${run.signal}`;
}
/** What a program said, for a message: its error output, or what it printed when that is empty, or that it said nothing and how it ended. */
export function saidBy(who, run) {
    const words = (run.stderr.trim() === "" ? run.stdout : run.stderr).trim();
    return words === "" ? `${who} said nothing and ${endingOf(run)}.` : words;
}
/** A time limit in the words a person reads. */
function durationOf(ms) {
    const [count, unit] = ms >= 60_000 ? [ms / 60_000, "minute"] : [ms / 1000, "second"];
    return counted(count, unit);
}
/** The variables of an environment that have a value. */
export function variablesOf(env) {
    return Object.fromEntries(Object.entries(env).flatMap(([name, value]) => (value === undefined ? [] : [[name, value]])));
}
/**
 * The variables for a tool that is itself a Node program: the folder of the given Node comes first on its PATH. Such a
 * tool starts `node` by name, so it runs on the harness's Node whatever node the machine has, or none.
 */
export function withNodeFirst(env, nodeFile) {
    const theirs = variablesOf(env);
    const rest = theirs.PATH === undefined || theirs.PATH === "" ? [] : [theirs.PATH];
    return { ...theirs, PATH: [dirname(nodeFile), ...rest].join(delimiter) };
}
/**
 * The variables of an environment without a program's own, named by what they start with.
 * By its own variables a person's environment could change what the program does for the harness.
 */
export function withoutVariablesOf(env, prefix) {
    return Object.fromEntries(Object.entries(env).filter(([name]) => !name.startsWith(prefix)));
}
/** Room for what a program prints in one run. */
const MAX_OUTPUT_BYTES = 16 * 1024 * 1024;
/** The release file of a tool installer is tens of megabytes. Far past this, the download is stuck. */
const DOWNLOAD_TIME_LIMIT_MS = 10 * 60_000;
export const runProgram = (program, args, env, timeLimitMs, cwd, input) => {
    const run = spawnSync(program, args, {
        env,
        cwd,
        encoding: "utf8",
        timeout: timeLimitMs,
        maxBuffer: MAX_OUTPUT_BYTES,
        ...(input === undefined ? { stdio: ["ignore", "pipe", "pipe"] } : { input, stdio: ["pipe", "pipe", "pipe"] }),
    });
    if (run.error !== undefined) {
        const code = codeOf(run.error);
        throw new ProgramFault(faultOf(program, run.error, timeLimitMs), { cause: run.error, tooMuch: code === "ENOBUFS", tooLong: code === "ETIMEDOUT" });
    }
    return { status: run.status, signal: run.signal, stdout: run.stdout, stderr: run.stderr };
};
/** How the keeper of a group ends when the group ran past its time limit: by the system's own signal for a timer that went off. */
const TIME_IS_UP = "SIGALRM";
/**
 * Starts a program as the head of a group of its own, and stops the whole group when the time is up or when it is stopped
 * itself. Handed over as text, for Node to run in a process of its own: the harness waits for it and can watch no clock.
 */
const KEEPER = `
const { spawn } = require("node:child_process");
const [limit, program, ...args] = process.argv.slice(1);
const child = spawn(program, args, { detached: true, stdio: "inherit" });
const stopAll = () => { try { process.kill(-child.pid, "SIGKILL"); } catch (error) { if (error.code !== "ESRCH") throw error; } };
const timer = setTimeout(() => { stopAll(); process.kill(process.pid, "${TIME_IS_UP}"); }, Number(limit));
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(signal, () => { stopAll(); process.exit(1); });
child.on("error", (error) => { clearTimeout(timer); console.error(error.message); process.exitCode = 127; });
child.on("exit", (status) => { clearTimeout(timer); process.exitCode = status ?? 1; });
`;
/** Time for the keeper to stop its group before it is stopped itself. */
const KEEPER_SPARE_MS = 10_000;
/**
 * Runs a program that starts others, such as one that runs tests in several processes at once. Past the time limit all of
 * them are stopped, where `runProgram` stops only the program itself and leaves the others running. Windows has no such
 * groups, so there it is as `runProgram`.
 */
export const runGroup = (program, args, env, timeLimitMs, cwd, input) => {
    if (process.platform === "win32") {
        return runProgram(program, args, env, timeLimitMs, cwd, input);
    }
    const ran = runProgram(process.execPath, ["-e", KEEPER, "--", String(timeLimitMs), program, ...args], env, timeLimitMs + KEEPER_SPARE_MS, cwd, input);
    if (ran.signal === TIME_IS_UP) {
        const cause = Object.assign(new Error("its time is up"), { code: "ETIMEDOUT" });
        throw new ProgramFault(faultOf(program, cause, timeLimitMs), { cause, tooLong: true });
    }
    return ran;
};
/** Why a program could not be run to its end, named as what happened. */
function faultOf(program, error, timeLimitMs) {
    const code = codeOf(error);
    if (code === "ETIMEDOUT") {
        return `${program} did not finish within ${durationOf(timeLimitMs)}.`;
    }
    if (code === "ENOBUFS") {
        return `${program} printed more than the harness takes in (${String(MAX_OUTPUT_BYTES / 1024 / 1024)} MB).`;
    }
    return `${program} could not be started: ${error.message}`;
}
/**
 * Fetches the address in a second Node process, so the parts that call it stay synchronous as setup is.
 * The second process writes the file and says on its error output why it could not.
 */
const FETCH_SCRIPT = `
const [url, file] = process.argv.slice(-2);
try {
  const response = await fetch(url);
  if (!response.ok) throw new Error("the server answered " + response.status);
  (await import("node:fs")).writeFileSync(file, Buffer.from(await response.arrayBuffer()));
} catch (error) {
  process.stderr.write(error instanceof Error ? (error.cause instanceof Error ? error.message + ": " + error.cause.message : error.message) : String(error));
  process.exit(1);
}`;
/**
 * A download that starts the second process through the given runner. The process gets the person's variables, and
 * Node is told to use the proxy they name (HTTPS_PROXY and the like): Node's fetch does not on its own (Node 22.21 and later).
 */
export function downloadWith(run) {
    return (url, file) => {
        let ran;
        try {
            ran = run(process.execPath, ["--input-type=module", "-e", FETCH_SCRIPT, url, file], { ...variablesOf(process.env), NODE_USE_ENV_PROXY: "1" }, DOWNLOAD_TIME_LIMIT_MS);
        }
        catch (error) {
            if (error instanceof ProgramFault) {
                throw new ProgramFault(`The download of ${url} failed: ${error.message}`, { cause: error });
            }
            throw error;
        }
        if (ran.status !== 0) {
            throw new Error(`The download of ${url} failed: ${saidBy("it", ran)}`);
        }
    };
}
export const downloadFile = downloadWith(runProgram);
