import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { usableLock } from "../lock/lock.js";
import { RULES_FILE } from "../conditions/rules-file.js";
import { allowed, catalogFile, defineCheck } from "./check.js";
/** The moments at which rules go into every session: at its start, and with each message a person sends. */
const EVERY_SESSION = ["session-start", "each-prompt"];
/** The number of lines of a text, the last one counted whether or not it ends in a line feed. */
function linesIn(text) {
    const lines = text.split(/\r?\n/);
    return lines.at(-1) === "" ? lines.length - 1 : lines.length;
}
/**
 * Keeps the rules loaded into every session short (decision-137): the rules the harness's items give the agent at the
 * start of a session or with each message, and the project's rules file. At the start of a session it counts their lines,
 * and when they are over the limit it tells the agent which files hold how many and to move detail into a skill.
 */
export const rulesSize = defineCheck({
    name: "rules-size",
    readsFiles: false,
    onlyAt: ["session-start"],
    options: z.strictObject({
        /** The most lines the always-on rules may have in all. */
        limit: z.number().int().positive(),
    }),
    files: () => [],
    work(event, { limit }, context) {
        const last = usableLock(event.projectDir);
        if (!("lock" in last)) {
            throw new Error(last.problem);
        }
        const harnessFiles = last.lock.items
            .filter((item) => item.moments.some((moment) => EVERY_SESSION.includes(moment)))
            .flatMap((item) => context.wiring.checkFor(item.run.check).rulesFiles?.(item.run.options) ?? [])
            .map((path) => ({ name: path, lines: linesIn(readFileSync(catalogFile(context, path), "utf8")) }));
        const projectFile = join(event.projectDir, RULES_FILE);
        const files = [...harnessFiles, ...(existsSync(projectFile) ? [{ name: RULES_FILE, lines: linesIn(readFileSync(projectFile, "utf8")) }] : [])];
        const lines = files.reduce((sum, file) => sum + file.lines, 0);
        if (lines <= limit) {
            return allowed({ lines });
        }
        const counted = files.map((file) => `${file.name} ${String(file.lines)}`).join(", ");
        const text = `The rules loaded into every session are ${String(lines)} lines, over the limit of ${String(limit)} (${counted}). Move detail out of ${RULES_FILE} into a skill that is loaded when needed. If the harness's own rules are over it, tell the user.`;
        return { answer: { kind: "add-text", text }, rules: ["rules-over-limit"], facts: { lines } };
    },
});
