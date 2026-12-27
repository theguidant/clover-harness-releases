import * as z from "zod";
import { criticalActionSets } from "../catalog/catalog.js";
import { runnableTexts } from "../files/runnable-texts.js";
import { scriptsRun } from "../files/scripts-run.js";
import { programName, simpleCommands } from "../files/simple-commands.js";
import { staysOnThisMachine } from "./this-machine.js";
import { allowed, defineCheck } from "./check.js";
/** What the agent does with a critical action, in the owner's words for client servers. */
const INSTEAD = "Write the command for the user, say what it touches and what load it adds, and let them decide and run it.";
/** The set the project's own commands make, under a name no set of the catalog can have, since a catalog name has no space. */
const OWN_SET = { name: "the project's own", about: "what this project's setup keeps for the user" };
/** The sets of critical actions the project takes, from the catalog, then its own commands as one set when it named any. */
function takenSets({ harness, settings }) {
    const sets = criticalActionSets(harness.catalogDir);
    const taken = settings.criticalActions.map((name) => {
        const set = sets.get(name);
        if (set === undefined) {
            throw new Error(`The project takes the critical actions "${name}", which the catalog does not have.`);
        }
        return set;
    });
    const own = settings.ownCriticalActions;
    return own.length === 0 ? taken : [...taken, { ...OWN_SET, commands: own }];
}
/** True when the command starts with the prefix's words. Case is dropped, as Windows and PowerShell drop it. */
function startsWith(words, prefix) {
    const wanted = prefix.split(" ");
    return wanted.every((word, at) => programName(words[at] ?? "") === programName(word));
}
/** How a command that may run on this machine has to name it. */
const NAMING = "with the address `127.0.0.1` or `localhost` written in the command itself";
/** The first critical action a text runs: its command as written, and the set it is in. */
function firstCritical(text, sets) {
    for (const words of runnableTexts(text).flatMap(simpleCommands)) {
        for (const set of sets) {
            const prefix = set.commands.find((command) => startsWith(words, command));
            const here = set.onThisMachine;
            if (prefix !== undefined && !(here?.commands.includes(prefix) === true && staysOnThisMachine(words, text, here))) {
                return { command: words.slice(0, prefix.split(" ").length).join(" "), set, mayRunHere: here?.commands.includes(prefix) === true };
            }
        }
    }
    return undefined;
}
/**
 * Refuses a shell command on the project's list of critical actions before it runs: the command itself, a shell it hands
 * text to, and each shell script it names. Text that runs nothing, such as a note it writes to a file, is let through, and so is a
 * command its set allows on this machine, when it names this machine. The agent writes any other for the user instead (decisions 36, 100, 105 and 165).
 */
export const criticalActions = defineCheck({
    name: "critical-actions",
    onlyAt: ["before-action"],
    readsFiles: false,
    options: z.strictObject({}),
    files: () => [],
    rulesText(_options, context) {
        const quoted = (commands) => commands.map((command) => `\`${command}\``).join(", ");
        const sets = takenSets(context);
        const here = sets.flatMap((set) => set.onThisMachine?.commands ?? []);
        return [
            "### Commands only the user runs",
            `- Never run these, nor a script or a shell that runs them: ${quoted(sets.flatMap((set) => set.commands))}. ${INSTEAD} Until then, they are refused.`,
            ...(here.length === 0 ? [] : [`- On this machine you may run ${quoted(here)}, ${NAMING}.`]),
        ].join("\n");
    },
    work(event, _options, context) {
        if (event.action.kind !== "run-command") {
            return allowed();
        }
        const sets = takenSets(context);
        const texts = [{ text: event.action.command }, ...scriptsRun(event.action.command, event.projectDir)];
        for (const { name, text } of texts) {
            const found = firstCritical(text, sets);
            if (found !== undefined) {
                const where = name === undefined ? "" : `In ${name}: `;
                const message = `${where}\`${found.command}\` reaches ${found.set.about}, which only the user does in this project. Do not run it. ${INSTEAD}${found.mayRunHere ? ` For something on this machine you may run it, ${NAMING}.` : ""}`;
                return { answer: { kind: "block", message }, rules: ["critical-action"], facts: {} };
            }
        }
        return allowed();
    },
});
