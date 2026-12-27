import type { RunProgram } from "../tools/run.js";
import type { KeepAwake } from "./keep-awake.js";
/** Starts a program that goes on when this one ends, and gives the system's number of it. */
export type StartApart = (program: string, args: readonly string[]) => number;
export declare const startApart: StartApart;
/** Holds macOS awake with its own caffeinate. The screen may still go dark, and a closed lid still puts it to sleep. */
export declare function macKeepAwake(start: StartApart, runProgram: RunProgram, stop: (id: number) => void, platform: NodeJS.Platform): KeepAwake;
