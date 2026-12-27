import { McpServer } from "@modelcontextprotocol/server";
import { type OperationContext } from "../operations/context.js";
/**
 * An MCP server with one tool per operation (TASK-65.7). A read is marked read-only, so an agent's client may run it
 * without asking. Each call is a program's: setup refuses a change of settings or checks from it, as from an agent
 * (decision-96).
 */
export declare function mcpServer(context: Omit<OperationContext, "caller">): McpServer;
