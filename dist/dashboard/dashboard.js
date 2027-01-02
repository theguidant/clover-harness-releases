import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { API_HOST, API_TITLE, DOCUMENT_PATH, portOf, serveApi } from "../http/http.js";
import { sendNotices } from "../monitor/notices.js";
import { knownProjects } from "../projects/projects.js";
import { newerOnMachine } from "../release/newest.js";
import { AS_ITSELF_VARIABLE } from "../invocation/invocation.js";
import { saidBy } from "../tools/run.js";
/** How often the projects are looked through for work that waits for the user, failed or stalled. */
const NEWS_EVERY_MS = 60_000;
/** How often the machine is looked at for a newer version. */
const NEWER_EVERY_MS = 5_000;
/** How long a server on this machine has to say who it is. */
const ANSWER_TIME_MS = 2_000;
/** The program of each system that opens an address in the person's own browser. */
const OPENERS = { darwin: "open", linux: "xdg-open" };
/** Opens an address in the browser. Gives why it could not, so the person can open it by hand. */
export function openInBrowser(address, run, env, platform) {
    const opener = OPENERS[platform];
    if (opener === undefined) {
        return `no program is known that opens a browser on ${platform}`;
    }
    const ran = run(opener, [address], env, ANSWER_TIME_MS * 5);
    return ran.status === 0 ? undefined : saidBy(opener, ran);
}
const ApiDocument = z.object({ info: z.object({ title: z.literal(API_TITLE), version: z.string() }) });
/**
 * The harness that serves at an address already: its version, and whether it serves the pages too or the operations
 * alone. Nothing when nothing answers there, or another program does.
 */
export async function servingAt(address) {
    try {
        const answerTo = (path) => fetch(`${address}${path}`, { signal: AbortSignal.timeout(ANSWER_TIME_MS) });
        const document = ApiDocument.safeParse(await (await answerTo(DOCUMENT_PATH)).json());
        return document.success ? { version: document.data.info.version, hasPages: (await answerTo("/")).ok } : undefined;
    }
    catch {
        // Nothing listens there, or what does speaks another language. Starting the server says which, when the port is taken.
        return undefined;
    }
}
/**
 * Looks through every project for news and sends the notifications, for as long as the server runs. A chat that hangs
 * runs no hook, so nothing else would notice it. Projects of every version are looked through, since only the newest serves.
 */
function sendNews(harness, wiring, failed) {
    for (const { dir, name, present } of knownProjects(harness.sharedDir)) {
        if (present) {
            try {
                sendNotices(dir, harness.sharedDir, wiring);
            }
            catch (error) {
                failed(`No notifications for ${name}: ${error instanceof Error ? error.message : String(error)}`);
            }
        }
    }
}
/** The version that is to serve in the place of this one: the newest on the machine, unless this one was asked to answer as itself. */
export function successorOf(harness, env) {
    return env[AS_ITSELF_VARIABLE] === undefined ? newerOnMachine(harness) : undefined;
}
/** The signals that end a server: a person's Ctrl+C, and the app or the system that stops it. */
const ENDINGS = ["SIGINT", "SIGTERM", "SIGHUP"];
/**
 * Writes to the log how this process ends: the signal that ends it, which then ends it as it would have, or the code it
 * exits with. A process another version takes over ends in neither way, and the log goes on from that version. Gives
 * what takes this off again, for a process that hands over in another way.
 */
export function logEnding(log) {
    const exited = (code) => {
        log.info({ code }, "Ended");
    };
    const endings = ENDINGS.map((signal) => ({
        signal,
        logged: () => {
            log.info({ signal }, "Ended by a signal");
            off();
            process.kill(process.pid, signal);
        },
    }));
    const off = () => {
        process.off("exit", exited);
        endings.forEach(({ signal, logged }) => process.off(signal, logged));
    };
    process.once("exit", exited);
    endings.forEach(({ signal, logged }) => process.once(signal, logged));
    return off;
}
/** This system's way to hand a process to another program, when it has one. */
export const replaceProcess = process.execve?.bind(process);
/** Waits until what was written to a stream has gone out. Writes to a pipe are not made at once on macOS. */
function written(stream) {
    return new Promise((done) => {
        stream.write("", () => {
            done();
        });
    });
}
/**
 * Runs another version in the place of this program. Where the system can, it takes over this very process, so no chain
 * of earlier versions waits behind it, and macOS still holds the app or the terminal that started it as the one whose
 * folder access it has. Elsewhere it runs as a child that has this one's input and output, ends when this one is told
 * to, and gives its exit code.
 */
export async function runInPlace({ node, program }, args, env, replace) {
    if (replace !== undefined) {
        await Promise.all([written(process.stdout), written(process.stderr)]);
        replace(node, [node, program, ...args], env);
    }
    return new Promise((ended, failed) => {
        const running = spawn(node, [program, ...args], { env, stdio: "inherit" });
        const endings = ENDINGS.map((signal) => ({ signal, pass: () => running.kill(signal) }));
        endings.forEach(({ signal, pass }) => process.on(signal, pass));
        const over = () => {
            endings.forEach(({ signal, pass }) => process.off(signal, pass));
        };
        running.once("error", (error) => {
            over();
            failed(error);
        });
        running.once("close", (code) => {
            over();
            ended(code ?? 0);
        });
    });
}
/**
 * Starts the server with the dashboard's pages, on this machine, for every project on its list. When a newer version
 * arrives on the machine it closes, once the changes under way are made, so that version can serve in its place.
 */
export async function serveDashboard(context, serving, failed) {
    const { harness, wiring } = context;
    const pagesDir = join(harness.packageDir, "pages");
    if (!existsSync(join(pagesDir, "index.html"))) {
        throw new Error(`The dashboard's pages are not at ${pagesDir}. In the harness's own repository, build them with npm run build.`);
    }
    const { newerEveryMs = NEWER_EVERY_MS, newsEveryMs = NEWS_EVERY_MS, ...at } = serving;
    const stop = new AbortController();
    const server = await serveApi(context, { ...at, pagesDir, stopping: stop.signal });
    const news = setInterval(() => {
        sendNews(harness, wiring, failed);
    }, newsEveryMs);
    const newer = setInterval(() => {
        if (successorOf(harness, context.env) !== undefined) {
            stop.abort();
        }
    }, newerEveryMs);
    server.once("close", () => {
        clearInterval(news);
        clearInterval(newer);
    });
    return { server, address: `http://${API_HOST}:${String(portOf(server))}` };
}
