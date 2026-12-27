import * as z from "zod";
import { areaLabel } from "../work-state/work-state.js";
import { allowed, defineCheck, stopOrTell } from "./check.js";
import { commandOf } from "./rule-text.js";
import { areaLabelling } from "./work-state.js";
/** Each task among the files that has no label of one of the project's areas. None when the project has named no areas. */
function withoutArea(workState, projectDir, files, areas) {
    if (areas.length === 0) {
        return [];
    }
    const wanted = new Set(areas.map(areaLabel));
    return workState
        .taskLabels(projectDir, files)
        .filter(({ labels }) => !labels.some((label) => wanted.has(label)))
        .map(({ task }) => task);
}
/**
 * After an edit, at the finish and at a commit, asks the tool the project keeps its work in what it finds wrong: its own health check, and each of its
 * files in the commit that it cannot read. Either stops the work, in the tool's own words. A file broken by hand or
 * by a shell command is caught here, whatever changed it (decisions 129 and 130).
 * Once the files can be read, each task among them must carry the label of one of the project's areas (decision-127).
 */
export const workStateFiles = defineCheck({
    name: "work-state-files",
    readsFiles: true,
    onlyAt: ["after-edit", "on-finish", "at-commit"],
    options: z.strictObject({}),
    files: () => [],
    work(event, _options, context) {
        const { harness, wiring, settings } = context;
        const { workState } = wiring;
        const program = wiring.toolSource(harness.sharedDir).programOf(workState.tool);
        const faults = workState.faults(program, event.projectDir, event.files);
        if (faults.length > 0) {
            const message = [
                `${workState.label} finds these faults in the work it keeps:`,
                ...faults.map((fault) => `- ${fault}`),
                `Put each one right through ${workState.label}'s commands, run as \`${commandOf(context)}\`.`,
            ].join("\n");
            return { answer: stopOrTell(event.moment, { text: message }), rules: ["work-state-faults"], facts: { faults: faults.length } };
        }
        const unlabelled = withoutArea(workState, event.projectDir, event.files, settings.areas);
        if (unlabelled.length === 0) {
            return allowed({ faults: 0, unlabelled: 0 });
        }
        const message = `These tasks have no area label: ${unlabelled.join(", ")}. ${areaLabelling(context)}`;
        return { answer: stopOrTell(event.moment, { text: message }), rules: ["task-without-area"], facts: { faults: 0, unlabelled: unlabelled.length } };
    },
});
