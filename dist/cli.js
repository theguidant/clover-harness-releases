#!/usr/bin/env node
import { homedir } from "node:os";
import { createInterface } from "node:readline/promises";
import { text } from "node:stream/consumers";
import { run } from "./command-line/command-line.js";
import { askInTerminal } from "./command-line/prompt.js";
import { sharedFolder } from "./files/shared-folder.js";
import { installedHarness } from "./package.js";
import { variablesOf } from "./tools/run.js";
const [, cliFile, ...args] = process.argv;
if (cliFile === undefined) {
    throw new Error("Node did not say which program it is running.");
}
/** Shows a prompt in the terminal and reads the line the person types. */
async function readLine(prompt) {
    const terminal = createInterface({ input: process.stdin, output: process.stdout });
    try {
        return await terminal.question(prompt);
    }
    finally {
        terminal.close();
    }
}
process.exitCode = await run(args, {
    cwd: process.cwd(),
    harness: () => installedHarness({ cliFile, nodeFile: process.execPath, homeDir: homedir(), sharedDir: sharedFolder(process.env, homedir()) }),
    // Read as a stream: a read of the whole input in one go fails when the sender has not written yet.
    readStdin: () => text(process.stdin),
    env: variablesOf(process.env),
    ask: process.stdin.isTTY ? (question, current) => askInTerminal(question, current, readLine) : undefined,
    out: (printed) => {
        process.stdout.write(printed);
    },
    err: (printed) => {
        process.stderr.write(printed);
    },
});
