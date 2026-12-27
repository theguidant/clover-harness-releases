import { closeSync, openSync, readSync, statSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { noShellTexts, without } from "./heredocs.js";
import { programName, SHELLS, simpleCommands } from "./simple-commands.js";
/** A script longer than this is not read: shell scripts are far shorter, and the reading must stay quick. */
const MAX_BYTES = 1024 * 1024;
/** The shells a script is written for, as its name ends and as its first line names them. */
const SHELL = [...SHELLS].join("|");
/** Names a shell script ends with. */
const SHELL_NAME = new RegExp(`\\.(${SHELL})$`, "i");
/** A first line that hands the file to a shell, such as `#!/bin/bash` or `#!/usr/bin/env zsh`. */
const SHELL_LINE = new RegExp(`^#!.*\\b(${SHELL})\\b`);
/** True for a file that is a shell script, by its name or by the first line of its text. */
export function isShellScript(path, text) {
    return SHELL_NAME.test(path) || SHELL_LINE.test(text);
}
/** The words of a command: split at spaces and at the shell's signs between commands, with quotes taken off. */
function wordsOf(command) {
    return command
        .split(/[\s;&|()<>`]+/)
        .map((word) => word.replace(/^["']+|["']+$/g, ""))
        .filter((word) => word !== "");
}
/** Words that run a file in the shell that reads them. */
const SOURCING = new Set(["source", "."]);
/**
 * The files a command hands to a shell, as in `sh notes.txt` and `. notes.txt`, and those it runs by their path, as in `./notes`.
 * Text within it that no shell reads, such as Python code, holds no commands: a path in it is no program that runs.
 */
function handedToShell(command) {
    const files = simpleCommands(without(command, 0, command.length, noShellTexts(command))).map(([program = "", ...rest]) => {
        const reads = SHELLS.has(programName(program)) || SOURCING.has(program);
        return reads ? rest.find((word) => !word.startsWith("-")) : program.includes("/") ? program : undefined;
    });
    return new Set(files.filter((file) => file !== undefined));
}
/** True for text a shell takes as its own when it is handed the file: no program in machine code, and no script for another program. */
function readByShell(text) {
    return !text.includes("\0") && (!text.startsWith("#!") || SHELL_LINE.test(text));
}
/**
 * The text of a file that is a shell script, by its name or its first line, or that is handed to a shell; undefined for anything else.
 * A word the system cannot look up or read, such as one too long to be a path, is no script it can run either.
 */
function shellScript(path, handed) {
    try {
        return readShellScript(path, handed);
    }
    catch (error) {
        if (error instanceof Error && "code" in error) {
            return undefined;
        }
        throw error;
    }
}
function readShellScript(path, handed) {
    const stats = statSync(path, { throwIfNoEntry: false });
    if (stats?.isFile() !== true || stats.size > MAX_BYTES) {
        return undefined;
    }
    const buffer = Buffer.alloc(stats.size);
    const file = openSync(path, "r");
    try {
        readSync(file, buffer, 0, stats.size, 0);
    }
    finally {
        closeSync(file);
    }
    const text = buffer.toString("utf8");
    return isShellScript(path, text) || (handed && readByShell(text)) ? text : undefined;
}
/**
 * The shell scripts a command names, found from the project folder: any word of the command that is a shell script file.
 * So `bash save.sh`, `./save.sh` and `source save.sh` are all found, and so is `sh notes.txt`, whatever the file is called. A script that another script runs is not read,
 * nor one named by a path in a variable, or found from a folder the command changes into.
 */
export function scriptsRun(command, projectDir) {
    const handed = handedToShell(command);
    const names = [...new Set([...wordsOf(command), ...handed])];
    return names.flatMap((name) => {
        const text = shellScript(isAbsolute(name) ? name : join(projectDir, name), handed.has(name));
        return text === undefined ? [] : [{ name, text }];
    });
}
