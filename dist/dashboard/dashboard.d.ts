import type { Server } from "node:http";
import type { OperationContext } from "../operations/context.js";
import type { Harness } from "../package.js";
import { type KeptVersion } from "../release/newest.js";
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
/** Runs another version in the place of this program: it has this one's input and output, ends when this one is told to, and gives its exit code. */
export declare function runInPlace({ node, program }: KeptVersion, args: readonly string[], env: Readonly<Record<string, string>>): Promise<number>;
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
