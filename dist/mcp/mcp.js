import { McpServer } from "@modelcontextprotocol/server";
import { call, isProcedure, traverseContractProcedures } from "@orpc/server";
import { z } from "zod";
import { failureText } from "../operations/context.js";
import { operations } from "../operations/operations.js";
/** The harness's name to an agent that reaches it over MCP. */
const SERVER_NAME = "clover-harness";
/** A tool's name: the operation's path joined with underscores, such as work_read, since some agents refuse dots in a name. */
function toolName(path) {
    return path.join("_");
}
/** What a tool gives back: the operation's text as it is, anything else as JSON. */
function shown(value) {
    return { content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }] };
}
/** A tool's failure, in the operation's own words. */
function failed(error) {
    return { isError: true, content: [{ type: "text", text: failureText(error) }] };
}
/** What a tool is made from: an operation's input, its description and its HTTP method, as oRPC keeps them. */
function definitionOf(definition, path) {
    const named = path.join(".");
    if (typeof definition !== "object" || definition === null) {
        throw new Error(`The operation ${named} has no definition.`);
    }
    const inputSchema = Reflect.get(definition, "inputSchema");
    const meta = Reflect.get(definition, "meta");
    const route = Reflect.get(definition, "route");
    const description = typeof meta === "object" && meta !== null ? Reflect.get(meta, "description") : undefined;
    if (typeof description !== "string") {
        throw new Error(`The operation ${named} has no description.`);
    }
    if (inputSchema !== undefined && !(inputSchema instanceof z.ZodObject)) {
        throw new Error(`The operation ${named} takes an input that is not an object, which a tool cannot take.`);
    }
    const method = typeof route === "object" && route !== null ? Reflect.get(route, "method") : undefined;
    return { inputSchema, description, method };
}
/**
 * An MCP server with one tool per operation (TASK-65.7). A read is marked read-only, so an agent's client may run it
 * without asking. Each call is a program's: setup refuses a change of settings or checks from it, as from an agent
 * (decision-96).
 */
export function mcpServer(context) {
    const server = new McpServer({ name: SERVER_NAME, version: context.harness.version });
    traverseContractProcedures({ router: operations, path: [] }, ({ contract, path }) => {
        if (!isProcedure(contract)) {
            throw new Error(`The operation ${path.join(".")} has no handler.`);
        }
        // A tool gives one answer, and what is told of the changes has no end.
        if (contract === operations.changes.watch) {
            return;
        }
        const { inputSchema, description, method } = definitionOf(contract["~orpc"], path);
        const annotations = { readOnlyHint: method === "GET" };
        const run = async (input) => {
            try {
                return shown(await call(contract, input, { context: { ...context, caller: "program" } }));
            }
            catch (error) {
                return failed(error);
            }
        };
        if (inputSchema === undefined) {
            server.registerTool(toolName(path), { description, annotations }, () => run(undefined));
        }
        else {
            server.registerTool(toolName(path), { description, inputSchema, annotations }, (input) => run(input));
        }
    });
    return server;
}
