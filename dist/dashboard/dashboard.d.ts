import type { Server } from "node:http";
import type { OperationContext } from "../operations/context.js";
import type { Harness } from "../package.js";
import { type KeptVersion } from "../release/newest.js";
import type { HarnessLog } from "../app-logs/harness-log.js";
import { type RunProgram } from "../tools/run.js";
/** Opens an address in the browser. Gives why it could not, so the person can open it by hand. */
export declare function openInBrowser(address: string, run: RunProgram, env: Readonly<Record<string, string>>, platform: NodeJS.Platform): string | undefined;
/**
 * The harness that serves at an address already: its version, and whether it serves the pages too or the operations
 * alone. Nothing when nothing answers there, or another program does.
 */
export declare function servingAt(address: string): Promise<{
    version: string;
    hasPages: boolean;
} | undefined>;
/** The version that is to serve in the place of this one: the newest on the machine, unless this one was asked to answer as itself. */
export declare function successorOf(harness: Harness, env: Readonly<Record<string, string>>): KeptVersion | undefined;
/**
 * Writes to the log how this process ends: the signal that ends it, which then ends it as it would have, or the code it
 * exits with. A process another version takes over ends in neither way, and the log goes on from that version. Gives
 * what takes this off again, for a process that hands over in another way.
 */
export declare function logEnding(log: HarnessLog): () => void;
/** Puts a program in the place of this process, keeping its id, its parent and its input and output: POSIX execve. Windows has none. */
export type ReplaceProcess = (file: string, args: readonly string[], env: Readonly<Record<string, string>>) => never;
/** This system's way to hand a process to another program, when it has one. */
export declare const replaceProcess: ReplaceProcess | undefined;
/**
 * Runs another version in the place of this program. Where the system can, it takes over this very process, so no chain
 * of earlier versions waits behind it, and macOS still holds the app or the terminal that started it as the one whose
 * folder access it has. Elsewhere it runs as a child that has this one's input and output, ends when this one is told
 * to, and gives its exit code.
 */
export declare function runInPlace({ node, program }: KeptVersion, args: readonly string[], env: Readonly<Record<string, string>>, replace: ReplaceProcess | undefined): Promise<number>;
/**
 * Starts the server with the dashboard's pages, on this machine, for every project on its list. When a newer version
 * arrives on the machine it closes, once the changes under way are made, so that version can serve in its place.
 */
export declare function serveDashboard(context: Omit<OperationContext, "caller">, serving: {
    port: number;
    startedByPerson: boolean;
    newerEveryMs?: number;
    newsEveryMs?: number;
}, failed: (text: string) => void): Promise<{
    server: Server;
    address: string;
}>;
