import { z } from "zod";
import { appLogs, clearLogs } from "../app-logs/app-logs.js";
import { AppLogs } from "../printed.js";
import { changing, Project, reading } from "./context.js";
/** The logs the project's applications write, where an agent looks first for a fault (decision-170). */
export const logOperations = {
    show: reading
        .output(AppLogs)
        .meta({ description: "How much the applications' logs in logs/ take up" })
        .input(Project)
        .handler(({ input }) => appLogs(input.project)),
    clear: changing
        .output(z.string())
        .meta({ description: "Clear the applications' logs in logs/. An agent does this only on the user's yes" })
        .input(Project)
        .handler(({ input, context }) => clearLogs(context.wiring.versionControl, input.project, Date.now())),
};
