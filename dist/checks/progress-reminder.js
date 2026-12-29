import * as z from "zod";
import { Name } from "../contracts/name.js";
import { PROGRESS_COMMAND } from "../invocation/invocation.js";
import { START_SCRIPT } from "../invocation/start-script.js";
import { runnableTexts } from "../files/runnable-texts.js";
import { simpleCommands, startsWith } from "../files/simple-commands.js";
import { agentWork, markedByUser, openWork } from "../monitor/reports.js";
import { countLongCommand } from "../state/long-commands.js";
import { noteQuiet } from "../state/quiet-calls.js";
import { allowed, defineCheck } from "./check.js";
import { ruleText } from "./rule-text.js";
const COMMAND = `sh ${START_SCRIPT} ${PROGRESS_COMMAND}`;
/** What an agent is told whose long work shows no steps. Told as a fact with the command, since Claude Code's documentation advises that for added text. */
const noSteps = (calls, skill) => `This work has taken ${String(calls)} tool calls, and the user's task monitor shows no steps for it. ` +
    `\`${COMMAND} start "<what the work is>" --step "<first step>" --step "<next step>"\` puts it there and prints its id, and \`${COMMAND} step <id> <number>\` marks a step done. ` +
    `The skill "${skill}" says how to choose the steps. Work that is about to end needs none.`;
/** What an agent is told that named its steps and then went quiet, with the work it has open, the newest first. */
function goneQuiet(calls, open) {
    const [work, ...others] = open;
    const step = work?.steps.findLast(({ state }) => state === "running");
    const which = work === undefined || others.length > 0
        ? "the work you named"
        : `"${work.title}" (${work.id})${step === undefined ? "" : ` on step ${step.number}, ${step.title}`}`;
    return (`The task monitor shows ${which}, with no report in the last ${String(calls)} tool calls. ` +
        `If a step is done, \`${COMMAND} step <id> <number>\` says so. If the work is over, \`${COMMAND} finish <id>\` ends it.`);
}
/** What an agent is told before a long command it runs in the foreground. A nudge: whether the command fits the background is its own call. */
const longCommand = (command) => `This command runs \`${command}\` in the foreground, so the user's task monitor shows it only as your current call, with no bar. ` +
    "A command run in the background gets a line of its own, with a bar once its output says how far it is, such as `3/10`. Whether this one fits that is your call.";
/** The first command of the list that a foreground command runs, as written. Nothing for a command in the background, or none of the list. */
function longCommandIn(action, longCommands) {
    if (action.kind !== "run-command" || action.background) {
        return undefined;
    }
    for (const words of runnableTexts(action.command).flatMap(simpleCommands)) {
        const prefix = longCommands.find((command) => startsWith(words, command));
        if (prefix !== undefined) {
            return words.slice(0, prefix.split(" ").length).join(" ");
        }
    }
    return undefined;
}
/** Both answers' texts in one, or the one there is. */
function withNudge(result, nudge, facts) {
    if (nudge === undefined) {
        return result;
    }
    const text = result.answer.kind === "add-text"
        ? `${result.answer.text}\n\n${nudge}`
        : nudge;
    return {
        answer: { kind: "add-text", text },
        rules: [...result.rules, "long-command"],
        facts: { ...result.facts, ...facts },
    };
}
/** What an agent is told at the person's next message: what they marked themselves, and the work its last turn left open. Nothing when there is neither. */
function atMessage(projectDir, session, since) {
    const marks = markedByUser(projectDir, session, since);
    // Work that waits by its agent's own word was not forgotten, and a sub-agent's work is its own to finish.
    const open = openWork(projectDir, session).filter(({ state, under }) => state === "running" && under === null);
    const parts = [
        ...(marks.length === 0
            ? []
            : [
                `The user marked this on the task monitor: ${marks.join("; ")}. Go by that.`,
            ]),
        ...(open.length === 0
            ? []
            : [
                `Your last turn ended with work open on the user's task monitor: ${open.map(({ id, title }) => `"${title}" (${id})`).join(", ")}. ` +
                    `If it is over, \`${COMMAND} finish <id>\` ends it. If a step is done, \`${COMMAND} step <id> <number>\` says so.`,
            ]),
    ];
    return parts.length === 0 ? undefined : parts.join(" ");
}
/**
 * Keeps the task monitor true: an agent whose work takes many tool calls with no steps on the monitor is told so, a few
 * times at most, and an agent with open work is told when it has not reported for long (decision-157). It goes by what the
 * monitor holds, so a report through any tool or script counts. With the person's next message it is told what its last
 * turn left open, and what the person marked themselves (decision-159). It never stops anything, and it gives the rule
 * that has agents name their steps.
 */
export const progressReminder = defineCheck({
    name: "progress-reminder",
    readsFiles: false,
    onlyAt: ["each-prompt", "before-action"],
    options: z.strictObject({
        /** The skill that says how steps are chosen and reported. */
        skill: Name,
        /** The rule that has agents name their steps, relative to the catalog folder. */
        rules: z.string().min(1),
        /** The tool calls before each reminder of work with no steps, each counted from the one before. One reminder for each. */
        remindAfter: z.array(z.number().int().positive()).min(1),
        /** After this many tool calls without a report, an agent with open work is told so. */
        quietAfter: z.number().int().positive(),
        /** Commands that usually take long, by their first words, such as a download or an install. */
        longCommands: z.array(z.string().min(1)),
        /** A foreground command of that list is nudged at the first and then at every this many more. */
        longEvery: z.number().int().min(2),
    }),
    files: ({ rules }) => [rules],
    skills: ({ skill }) => [skill],
    rulesText: ({ rules }, context) => ruleText(context, rules),
    work(event, { skill, remindAfter, quietAfter, longCommands, longEvery }) {
        const { projectDir, session } = event;
        if (event.moment === "each-prompt") {
            if (!event.sentByPerson) {
                return allowed();
            }
            let since;
            noteQuiet(projectDir, session, undefined, (known) => {
                since = known.prompted;
                return {
                    ...known,
                    calls: 0,
                    told: 0,
                    prompted: new Date().toISOString(),
                };
            });
            const text = atMessage(projectDir, session, since);
            return text === undefined
                ? allowed()
                : {
                    answer: { kind: "add-text", text },
                    rules: ["open-work"],
                    facts: {},
                };
        }
        const long = longCommandIn(event.action, longCommands);
        const commands = long === undefined
            ? 0
            : countLongCommand(projectDir, session, event.bySubAgent);
        const nudge = long !== undefined && commands % longEvery === 1
            ? longCommand(long)
            : undefined;
        return withNudge(stepsAt(event, { skill, remindAfter, quietAfter }), nudge, { commands });
    },
});
/** What the steps call for at a tool call: a reminder of steps not named, or of steps not reported. */
function stepsAt(event, { skill, remindAfter, quietAfter, }) {
    const { projectDir, session } = event;
    const { open, reported } = agentWork(projectDir, session);
    let began = new Date().toISOString();
    const { calls, told } = noteQuiet(projectDir, session, event.bySubAgent, (known) => {
        began = known.began ?? began;
        return {
            ...known,
            began,
            ...(reported === undefined ? {} : { seen: reported }),
            calls: reported === known.seen ? known.calls + 1 : 0,
        };
    });
    // A sub-agent's work is what was started since its first call; the main agent's is what is not under a sub-agent.
    const own = open.filter((work) => event.bySubAgent === undefined
        ? work.under === null
        : work.started >= began);
    if (own.length > 0) {
        if (calls < quietAfter) {
            return allowed();
        }
        noteQuiet(projectDir, session, event.bySubAgent, (known) => ({
            ...known,
            calls: 0,
        }));
        return {
            answer: { kind: "add-text", text: goneQuiet(calls, own) },
            rules: ["quiet-steps"],
            facts: { calls },
        };
    }
    const after = remindAfter[told];
    if (after === undefined || calls < after) {
        return allowed();
    }
    noteQuiet(projectDir, session, event.bySubAgent, (known) => ({
        ...known,
        calls: 0,
        told: known.told + 1,
    }));
    return {
        answer: { kind: "add-text", text: noSteps(calls, skill) },
        rules: ["no-steps"],
        facts: { calls },
    };
}
