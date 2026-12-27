import { chmodSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { shellLiteral } from "../invocation/invocation.js";
import { saidBy } from "../tools/run.js";
const TIME_LIMIT_MS = 10_000;
/**
 * A new terminal window on a Mac. macOS opens a file that ends in .command in the terminal app the user chose for it,
 * Terminal when they chose none, and runs it there. The file removes itself as its first step.
 */
export function macTerminalWindow(run, platform) {
    return {
        available: platform === "darwin",
        open({ folder, command, shell }) {
            const dir = mkdtempSync(join(tmpdir(), "harness-window-"));
            const file = join(dir, "open.command");
            writeFileSync(file, ["#!/bin/sh", `rm -rf ${shellLiteral(dir)}`, `cd ${shellLiteral(folder)} && exec ${shellLiteral(shell)} -lic ${shellLiteral(command)}`, ""].join("\n"));
            chmodSync(file, 0o700);
            const ran = run("/usr/bin/open", [file], {}, TIME_LIMIT_MS);
            if (ran.status !== 0) {
                throw new Error(`macOS did not open a terminal window: ${saidBy("open", ran)}`);
            }
        },
    };
}
