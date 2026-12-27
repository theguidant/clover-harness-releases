import { spawn } from "node:child_process";
/** The programs of macOS that hold it awake and list what runs. They come with the system. */
const PROGRAM = "/usr/bin/caffeinate";
const LIST = "/bin/ps";
const TIME_LIMIT_MS = 5000;
export const startApart = (program, args) => {
    const child = spawn(program, args, { detached: true, stdio: "ignore", env: {} });
    // A program that does not start has no number, which is what is told below.
    child.on("error", () => undefined);
    if (child.pid === undefined) {
        throw new Error(`${program} did not start.`);
    }
    child.unref();
    return child.pid;
};
/** Holds macOS awake with its own caffeinate. The screen may still go dark, and a closed lid still puts it to sleep. */
export function macKeepAwake(start, runProgram, stop, platform) {
    return {
        available: platform === "darwin",
        hold: (seconds) => start(PROGRAM, ["-i", "-t", String(seconds)]),
        release(holder) {
            // The number of a program that is over can by now be another program's.
            if (runProgram(LIST, ["-o", "comm=", "-p", String(holder)], {}, TIME_LIMIT_MS).stdout.trim() === PROGRAM) {
                stop(holder);
            }
        },
    };
}
