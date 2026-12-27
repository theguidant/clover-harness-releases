import { COMMAND_CHECK, CommandOptions } from "../contracts/command.js";
import { endingOf, runProgram } from "../tools/run.js";
import { allowed, defineCheck, stopOrTell } from "./check.js";
import { asArgument, runOwnCommand, shown } from "./project-command.js";
/**
 * Runs a command of the project's on the files it is handed: its linter, its type check, its tests.
 * The item names the command for each moment as words, and no shell reads them. The command runs in the project folder,
 * or in the folder of it the item names, and passes when it ends with status 0.
 * A program that is missing, or that runs past the item's time limit, fails the check. The check knows no tool and no language.
 */
export function commandOnFiles(run = runProgram, env = process.env) {
    return defineCheck({
        name: COMMAND_CHECK,
        readsFiles: true,
        long: true,
        options: CommandOptions,
        files: () => [],
        onWholeProject: ({ commands, fileNames, folder }, moment) => (fileNames ? undefined : JSON.stringify([commands[moment], folder])),
        work(event, options, context) {
            const facts = { files: event.files.length };
            if (event.files.length === 0) {
                return allowed(facts);
            }
            const came = runOwnCommand({ run, env, versionControl: context.wiring.versionControl }, event, options, (from) => {
                const handed = options.fileNames ? event.files.map((file) => asArgument(from(file))) : [];
                return { handed, files: handed.length };
            });
            if ("notRun" in came) {
                return { answer: stopOrTell(event.moment, { text: came.notRun }), rules: ["not-run"], facts };
            }
            const { ran, command } = came;
            const status = ran.status === null ? {} : { status: ran.status };
            if (ran.status === 0) {
                return allowed({ ...facts, ...status });
            }
            const text = [`This project's check failed: ${command} ${endingOf(ran)}.`, ...shown(ran)].join("\n");
            return { answer: stopOrTell(event.moment, { text }), rules: ["failed"], facts: { ...facts, ...status } };
        },
    });
}
