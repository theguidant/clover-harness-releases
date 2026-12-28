import { createServer } from "node:http";
import { OpenAPIGenerator } from "@orpc/openapi";
import { OpenAPIHandler } from "@orpc/openapi/node";
import { BodyLimitPlugin } from "@orpc/server/node";
import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4";
import sirv from "sirv";
import { failureText } from "../operations/context.js";
import { operations } from "../operations/operations.js";
import { onTheList, otherVersionOf, projectIn, senderOf } from "./guards.js";
import { changeByOwnVersion } from "./own-version.js";
/** Where the operations are served: each at its own path below this, such as /api/work/read. */
export const API_PREFIX = "/api";
/** The API's name in its OpenAPI document, by which another program knows the harness serves at an address. */
export const API_TITLE = "Clover Harness";
/** Where the API's OpenAPI document is served. */
export const DOCUMENT_PATH = "/openapi.json";
/** Only this machine reaches the API: it has no sign-in yet (decision-148). */
export const API_HOST = "127.0.0.1";
/** The port the API is served on when none is given. My own pick: one no common tool takes. */
export const API_PORT = 4747;
/** The port a server listens on. */
export function portOf(server) {
    const address = server.address();
    if (address === null || typeof address === "string") {
        throw new Error("The server listens on no port.");
    }
    return address.port;
}
/** A request body larger than this is refused. The largest the operations take is a set of setup answers. */
const BODY_LIMIT_BYTES = 1_000_000;
/** Answers a request no operation answered, with why, in the shape oRPC gives its own failures. */
function answer(response, status, message) {
    response.writeHead(status, { "content-type": "application/json" });
    response.end(JSON.stringify({ status, message }));
}
/**
 * The OpenAPI document of every operation, for the harness version given. A server adds who started it, in `x-started-by`,
 * so another app can tell whether a change of settings it passes on will be taken (decision-186).
 */
export async function apiDocument(version, startedBy) {
    const generator = new OpenAPIGenerator({ schemaConverters: [new ZodToJsonSchemaConverter()] });
    return generator.generate(operations, {
        info: { title: API_TITLE, version, ...(startedBy === undefined ? {} : { "x-started-by": startedBy }) },
        servers: [{ url: API_PREFIX }],
    });
}
/** The one change this version makes in a project of another version: the update that ends the difference. */
const UPDATE = "projects.update";
/**
 * Serves every operation over HTTP on this machine, as REST with an OpenAPI document, for every project on the machine's
 * list. On a server a person started, a call from this machine is that person's, from its own pages or passed on by another
 * program such as Clover (decision-186). On one an agent started, a call is a program's: setup refuses a change of
 * settings or checks from it, as from an agent (decision-96). A change in a project of another version is made by that version (decision-182).
 */
export async function serveApi(context, { port, pagesDir, startedByPerson = false, stopping }) {
    const { harness } = context;
    const handler = new OpenAPIHandler(operations, {
        plugins: [new BodyLimitPlugin({ maxBodySize: BODY_LIMIT_BYTES })],
        clientInterceptors: [
            (call) => {
                const project = projectIn(call.input);
                if (project !== undefined) {
                    onTheList(project, harness);
                    const version = otherVersionOf(project, harness);
                    if (version !== undefined && call.procedure["~orpc"].route.method !== "GET" && call.path.join(".") !== UPDATE) {
                        const change = { project, version, path: `${API_PREFIX}/${call.path.join("/")}`, input: call.input, byPerson: call.context.caller === "person" };
                        return changeByOwnVersion(change, API_HOST, context.env);
                    }
                }
                return call.next();
            },
        ],
    });
    const document = JSON.stringify(await apiDocument(harness.version, startedByPerson ? "user" : "agent"));
    // Every address that is no file is a page of the one app the pages are, which reads the address itself.
    const pages = pagesDir === undefined ? undefined : sirv(pagesDir, { single: true });
    const reads = new Set();
    const server = createServer((request, response) => {
        if (request.method === "GET") {
            reads.add(response);
            response.once("close", () => reads.delete(response));
        }
        const sender = senderOf(request);
        if (sender === "other-page") {
            answer(response, 403, "Only a page of Clover Harness on this machine may do this.");
            return;
        }
        if (request.method === "GET" && request.url === DOCUMENT_PATH) {
            response.writeHead(200, { "content-type": "application/json" });
            response.end(document);
            return;
        }
        // A person started this server, so a call from this machine is theirs: from its own pages, or passed on by another
        // program such as Clover. No check of who is calling yet (decision-186).
        const caller = startedByPerson ? "person" : "program";
        handler.handle(request, response, { prefix: API_PREFIX, context: { ...context, caller } }).then(({ matched }) => {
            if (matched) {
                return;
            }
            const none = () => {
                answer(response, 404, "No operation at this path.");
            };
            if (pages === undefined || request.url?.startsWith(`${API_PREFIX}/`) === true) {
                none();
            }
            else {
                pages(request, response, none);
            }
        }, (error) => {
            answer(response, 500, failureText(error));
        });
    });
    stopping?.addEventListener("abort", () => {
        server.close();
        reads.forEach((response) => response.destroy());
    });
    await new Promise((done, failed) => {
        server.once("error", failed);
        server.listen(port, API_HOST, () => {
            server.off("error", failed);
            done();
        });
    });
    return server;
}
