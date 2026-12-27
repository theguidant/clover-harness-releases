import { parse } from "unbash";
/** Programs that never run a file they are handed as shell text. */
export const NO_SHELL = new Set(["node", "python", "python3", "rm"]);
/** The commands a statement joins with `|`, `&&` and `||`; undefined when it holds anything else, such as a loop. */
export function commandsOf(statement) {
    const joined = statement.command.type === "AndOr" ? statement.command.commands : [statement.command];
    const placed = [];
    for (const node of joined) {
        const piped = node.type === "Pipeline" && node.commands.length > 1;
        for (const command of node.type === "Pipeline" ? node.commands : [node]) {
            if (command.type !== "Command") {
                return undefined;
            }
            placed.push({ command, piped });
        }
    }
    return placed;
}
/** The words a command hands its program; an assignment among them counts as written. */
export function argumentsOf(command) {
    return command.args.map((argument) => argument.text);
}
export function isHereDoc(redirect) {
    return redirect.type === "HereDoc";
}
/** The files `cat` or `tee` writes its input to; undefined when it does anything else with it. */
export function filesWritten(command) {
    const files = command.name?.text === "tee" ? argumentsOf(command) : [];
    if (command.name?.text !== "tee" && (command.name?.text !== "cat" || argumentsOf(command).length > 0)) {
        return undefined;
    }
    for (const redirect of command.redirects.filter((one) => !isHereDoc(one))) {
        if (redirect.type !== "Redirect" || ![">", ">>", ">|"].includes(redirect.operator) || redirect.target === undefined) {
            return undefined;
        }
        files.push(redirect.target.text);
    }
    return files;
}
/** The text without the given parts of it, which are in order. */
export function without(text, from, to, parts) {
    let kept = "";
    let at = from;
    for (const { pos, end } of parts) {
        kept += text.slice(at, pos);
        at = end;
    }
    return kept + text.slice(at, to);
}
/** True for a heredoc (`<<'E'`) whose text no shell reads: a program that is no shell gets it, or it is shown or written to a file. */
function isNoShellText({ command, piped }, heredoc) {
    return heredoc.delimiter?.quoted === true && !piped && (NO_SHELL.has(command.name?.text ?? "") || filesWritten(command) !== undefined);
}
/** The texts within a command that no shell reads, in order. None for a command that cannot be read. */
export function noShellTexts(text) {
    const { commands: statements, errors } = parse(text);
    if (errors !== undefined && errors.length > 0) {
        return [];
    }
    return statements.flatMap((statement) => (commandsOf(statement) ?? []).flatMap((one) => one.command.redirects.filter(isHereDoc).flatMap((heredoc) => (isNoShellText(one, heredoc) ? [heredoc.body] : []))));
}
