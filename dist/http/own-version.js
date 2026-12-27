import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createInterface } from "node:readline";
import { ORPCError } from "@orpc/server";
import { z } from "zod";
import { messageOf } from "../errors.js";
import { AS_ITSELF_VARIABLE, DASHBOARD_COMMAND, SERVE_COMMAND } from "../invocation/invocation.js";
import { START_SCRIPT } from "../invocation/start-script.js";
/** How long a project's own version has to start its server. */
const START_TIME_MS = 30_000;
const ADDRESS = /http:\/\/127\.0\.0\.1:\d+/;
/** A port nothing listens on. The dashboard of an earlier version takes no word for "any". */
function freePort(host) {
    return new Promise((found, failed) => {
        const server = createServer();
        server.once("error", failed);
        server.listen(0, host, () => {
            const address = server.address();
            server.close(() => {
                if (address === null || typeof address === "string") {
                    failed(new Error("No free port was found."));
                }
                else {
                    found(address.port);
                }
            });
        });
    });
}
/** Waits until a server says where it listens. Fails with what it said when it ends first, or says nothing in time. */
function addressOf(server) {
    return new Promise((found, failed) => {
        const said = [];
        const late = setTimeout(() => {
            failed(new Error(`It did not start within ${String(START_TIME_MS / 1000)} seconds.`));
        }, START_TIME_MS);
        const read = (stream) => {
            if (stream !== null) {
                // Read to its end, so the server never waits for a reader.
                createInterface({ input: stream }).on("line", (line) => {
                    said.push(line);
                    const [address] = ADDRESS.exec(line) ?? [];
                    if (address !== undefined) {
                        clearTimeout(late);
                        found(address);
                    }
                });
            }
        };
        read(server.stdout);
        read(server.stderr);
        server.once("error", (error) => {
            clearTimeout(late);
            failed(error);
        });
        server.once("close", () => {
            clearTimeout(late);
            failed(new Error(said.join("\n")));
        });
    });
}
const Failure = z.object({ message: z.string() });
/**
 * Makes a change in a project through the version the project is set up with, so the files it writes are ones that version
 * knows. The project's own start script starts that version's server, which has the same operations at the same paths,
 * and it is stopped after the one change. It is told to answer as itself, so it never hands the change on again.
 */
export async function changeByOwnVersion({ project, version, path, input, byPerson }, host, env) {
    const port = String(await freePort(host));
    // Only the dashboard can be told that a person started it, in every version that has it.
    const words = byPerson ? [DASHBOARD_COMMAND, "--open", "false", "--by", "user"] : [SERVE_COMMAND];
    const server = spawn("sh", [START_SCRIPT, ...words, "--port", port], { cwd: project, env: { ...env, [AS_ITSELF_VARIABLE]: "1" }, stdio: ["ignore", "pipe", "pipe"] });
    try {
        const address = await addressOf(server).catch((error) => {
            throw new ORPCError("CONFLICT", { message: `This project uses Clover Harness ${version}, which could not be started to make the change. ${messageOf(error)}` });
        });
        const response = await fetch(`${address}${path}`, {
            method: "POST",
            headers: { "content-type": "application/json", ...(byPerson ? { origin: address } : {}) },
            body: JSON.stringify(input),
        });
        const text = await response.text();
        const answer = text === "" ? undefined : JSON.parse(text);
        if (response.ok) {
            return answer;
        }
        const message = response.status === 404
            ? `Clover Harness ${version}, which this project uses, cannot do this yet. Update the project first.`
            : (Failure.safeParse(answer).data?.message ?? `Clover Harness ${version} answered with status ${String(response.status)}.`);
        throw new ORPCError("OPERATION_FAILED", { status: response.status, message });
    }
    finally {
        server.kill();
    }
}
