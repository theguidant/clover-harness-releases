import * as z from "zod";
import { Unusable } from "../errors.js";
/** A task the harness creates: its title, what it is about, and what must be true when it is done, one line each. */
export const NewTask = z.strictObject({ title: z.string().min(1), description: z.string().min(1), criteria: z.array(z.string().regex(/^.+$/)).min(1) });
/** The statuses the harness gives a decision, as decision records name them. */
export const DECISION_STATUS = { proposed: "proposed", accepted: "accepted", rejected: "rejected", deferred: "deferred" };
/** How a label that names one of the project's areas starts, such as "area:checks" (decision-127). */
const AREA_MARK = "area:";
/** The label that names an area. */
export function areaLabel(area) {
    return `${AREA_MARK}${area}`;
}
/**
 * That the labels the tool offers for tasks hold the project's areas, as one more thing setup keeps right and the check
 * command reports (decision-127). The project's own labels that name no area stay, in their order, and the areas follow.
 * An area label that is no longer in the list is taken out.
 */
export function areaLabelsKept(workState, areas) {
    return (projectDir) => {
        const now = workState.labels(projectDir);
        const wanted = [...now.filter((label) => !label.startsWith(AREA_MARK)), ...areas.map(areaLabel)];
        if (wanted.length === now.length && wanted.every((label, at) => label === now[at])) {
            return undefined;
        }
        return {
            text: `The labels ${workState.label} offers for tasks do not match the project's areas (${areas.length === 0 ? "none" : areas.join(", ")}).`,
            fix: {
                done: `wrote the project's areas into the labels ${workState.label} offers for tasks`,
                apply: () => {
                    workState.keepLabels(projectDir, wanted);
                },
            },
        };
    };
}
/** That a decision can have each status the harness gives one. The project's own statuses stay, and the missing ones follow. */
export function decisionStatusesKept(workState) {
    return (projectDir) => {
        const now = workState.decisionStatuses(projectDir);
        const missing = Object.values(DECISION_STATUS).filter((status) => !now.includes(status));
        if (missing.length === 0) {
            return undefined;
        }
        return {
            text: `A decision in ${workState.label} cannot have the status ${missing.join(", ")} yet, which the harness gives it.`,
            fix: {
                done: `added the status ${missing.join(", ")} to those a decision can have in ${workState.label}`,
                apply: () => {
                    workState.keepDecisionStatuses(projectDir, [...now, ...missing]);
                },
            },
        };
    };
}
/**
 * That the project keeps its work in the tool, as one more thing setup keeps right and the check command reports.
 * Before the tools are installed it cannot ask the tool. It then reports the work state as not started, and setup
 * asks again once the tools are in place, which they are by then.
 * Files of an earlier version come first: the tool may upgrade them with any command, also one that only asks, and then
 * nothing says that they changed.
 */
export function workStateStarted(workState, tools) {
    return (projectDir) => {
        let program;
        try {
            program = tools.programOf(workState.tool);
        }
        catch (error) {
            if (!(error instanceof Unusable)) {
                throw error;
            }
        }
        if (workState.filesOutdated(projectDir)) {
            return {
                text: `The files ${workState.label} keeps in the project are of an earlier version.`,
                fix: {
                    done: `brought the files ${workState.label} keeps in the project to its present version: commit them`,
                    apply: () => {
                        workState.upgradeFiles(tools.programOf(workState.tool), projectDir);
                    },
                },
            };
        }
        if (program !== undefined && workState.started(program, projectDir)) {
            return undefined;
        }
        return {
            text: `The project does not keep its work in ${workState.label} yet.`,
            fix: {
                done: `started ${workState.label} in the project`,
                apply: () => {
                    workState.start(tools.programOf(workState.tool), projectDir);
                },
            },
        };
    };
}
