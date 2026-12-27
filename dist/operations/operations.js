import { createRouterClient } from "@orpc/server";
import { awayOperations } from "./away.js";
import { changeOperations } from "./changes.js";
import { logOperations } from "./logs.js";
import { setupModeOperations } from "./setup-mode.js";
import { hostOperations, projectOperations, releaseOperations, sessionOperations } from "./machine.js";
import { needOperations } from "./needs.js";
import { notificationOperations, progressOperations } from "./progress.js";
import { sideOperations } from "./side.js";
import { setupOperations } from "./setup.js";
import { checkOperations, commitOperations, decisionOperations, ruleOperations, taskOperations, workOperations } from "./work.js";
/**
 * Every operation of the harness, written once (TASK-65.7, proposal doc-125). The terminal, HTTP and MCP
 * are ways of access over this one list, and know nothing of each other.
 */
export const operations = {
    setup: setupOperations,
    projects: projectOperations,
    changes: changeOperations,
    hosts: hostOperations,
    sessions: sessionOperations,
    progress: progressOperations,
    away: awayOperations,
    logs: logOperations,
    side: sideOperations,
    setupMode: setupModeOperations,
    notifications: notificationOperations,
    needs: needOperations,
    work: workOperations,
    commits: commitOperations,
    releases: releaseOperations,
    rules: ruleOperations,
    decisions: decisionOperations,
    tasks: taskOperations,
    checks: checkOperations,
};
/** Calls the operations in this process, each with the context given. */
export function operationsFor(context) {
    return createRouterClient(operations, { context });
}
