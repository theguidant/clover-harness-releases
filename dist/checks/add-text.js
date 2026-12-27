import { readFileSync } from "node:fs";
import * as z from "zod";
import { allowed, catalogFile, defineCheck } from "./check.js";
const Options = z.strictObject({
    /** The text file, relative to the catalog folder. */
    file: z.string().min(1),
    /** Skip prompts the agent sent itself, such as a background task's report. */
    onlyFromPerson: z.boolean(),
});
/** Adds the text of a catalog file for the agent to read. */
export const addText = defineCheck({
    name: "add-text",
    readsFiles: false,
    options: Options,
    files: (options) => [options.file],
    rulesFiles: (options) => [options.file],
    work(event, options, context) {
        if (options.onlyFromPerson && event.moment === "each-prompt" && !event.sentByPerson) {
            return allowed();
        }
        const text = readFileSync(catalogFile(context, options.file), "utf8").trim();
        return { answer: { kind: "add-text", text }, rules: [], facts: {} };
    },
});
