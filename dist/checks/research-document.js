import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { researchFaults } from "../research/document.js";
import { allowed, defineCheck, stopOrTell } from "./check.js";
/**
 * At the finish and at a commit, reads each research document among the files and stops the work while one lacks a part
 * the research skill asks for: the plan, the search log, sources of several kinds and evidence against for each planned
 * question, the options weighed and what was not found. The agent searches on until the plan is met (TASK-14.6).
 */
export const researchDocument = defineCheck({
    name: "research-document",
    readsFiles: true,
    onlyAt: ["on-finish", "at-commit"],
    options: z.strictObject({}),
    files: () => [],
    work(event) {
        const faults = event.files.flatMap((file) => {
            const path = join(event.projectDir, file);
            return existsSync(path) ? researchFaults(readFileSync(path, "utf8")).map((fault) => `${file}: ${fault}`) : [];
        });
        if (faults.length === 0) {
            return allowed({ files: event.files.length, faults: 0 });
        }
        const message = [
            "The research is not complete yet:",
            ...faults.map((fault) => `- ${fault}`),
            'Search on until each part is met. What cannot be found goes under "## Gaps", with where it was searched.',
        ].join("\n");
        return { answer: stopOrTell(event.moment, { text: message }), rules: ["research-incomplete"], facts: { files: event.files.length, faults: faults.length } };
    },
});
