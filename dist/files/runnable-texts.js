import { basename } from "node:path";
import { parse } from "unbash";
import { argumentsOf, commandsOf, filesWritten, isHereDoc, noShellTexts, NO_SHELL, without } from "./heredocs.js";
import { isShellScript } from "./scripts-run.js";
import { simpleCommands } from "./simple-commands.js";
/** Programs that only show or search text. A line of nothing but these runs no other program. */
const READERS = new Set(["cd", "cat", "cut", "grep", "head", "tail", "uniq", "wc"]);
/** What git does with a file it is handed without reading it as its settings. */
const GIT_KEEPS = new Set(["add", "commit"]);
/** Signs of a program the shell runs inside a word: `$(...)`, backticks, `<(...)` and `>(...)`. */
const RUNS_INSIDE = /\$\(|`|[<>]\(/;
/** A file name written out in full, with nothing in it for the shell to work out. */
const PLAIN_NAME = /^[\w./~@+ -]+$/;
/** A place whose text git reads as its settings or its hooks. */
const OF_GIT = /(^|\/)\.git(config)?(\/|$)/;
/** True when no command that names the file could run it as shell text. A name found outside every command, such as in a comment, counts as one. */
function neverRun(name, elsewhere) {
    if (!elsewhere.includes(name)) {
        return true;
    }
    const naming = simpleCommands(elsewhere).filter((words) => words.some((word) => word.includes(name)));
    return naming.length > 0 && naming.every(([program = "", first = ""]) => NO_SHELL.has(program) || (program === "git" && GIT_KEEPS.has(first)));
}
/** True when a text written to the file stays text: no shell script, none of git's own files, and not run by the rest of the command. */
function staysText(file, body, elsewhere) {
    const name = basename(file);
    return (name !== "" &&
        PLAIN_NAME.test(file) &&
        !OF_GIT.test(file) &&
        !isShellScript(file, body) &&
        neverRun(name, elsewhere));
}
/** True when the text of a heredoc (`<<'E'`) runs nothing: the message of a commit, or text that is shown or written to a file. */
function isOnlyText({ command, piped }, heredoc, whole) {
    if (heredoc.delimiter?.quoted !== true || piped) {
        return false;
    }
    if (command.name?.text === "git") {
        return argumentsOf(command)[0] === "commit";
    }
    // Another text no shell reads is no command, so it is left out too, unless it names the file: then it may run it.
    const others = noShellTexts(whole).filter(({ pos }) => pos !== heredoc.body.pos);
    const elsewhere = without(whole, 0, whole.length, [command, heredoc.body, ...others].sort((a, b) => a.pos - b.pos));
    return filesWritten(command)?.every((file) => staysText(file, heredoc.body.text, elsewhere) && !others.some(({ text }) => text.includes(basename(file)))) ?? false;
}
/** True when a statement does nothing but show or search text. */
function onlyReads(placed, text) {
    return (!RUNS_INSIDE.test(text) &&
        placed.every(({ command }) => READERS.has(command.name?.text ?? "") && command.prefix.length === 0 && command.redirects.length === 0));
}
/** Two texts as commands after each other. The line end stays, since the first may end in a comment. */
function after(first, second) {
    return first === "" || /[;&]$/.test(first.trimEnd()) ? first + second : `${first};${second}`;
}
/**
 * The texts in a shell command that can run something, for a reader that takes a heredoc's text for commands, or a new line for a space.
 * Commands on lines of their own get a `;` between them. Text that only gets shown, written to a file or used as a commit's message
 * is left out, and so are searches. A command that hands text to a program, such as `python3 - <<'E'`, comes as a text of its own.
 * When it is not certain what a text does, it stays in; a command that cannot be read comes back whole.
 */
export function runnableTexts(text) {
    const { commands: statements, errors } = parse(text);
    if (errors !== undefined && errors.length > 0) {
        return [text];
    }
    let together = "";
    const apart = [];
    for (const [index, statement] of statements.entries()) {
        const from = index === 0 ? 0 : statement.pos;
        const to = statements[index + 1]?.pos ?? text.length;
        const placed = commandsOf(statement) ?? [];
        const heredocs = placed.flatMap((one) => one.command.redirects.filter(isHereDoc).map((heredoc) => ({ one, heredoc })));
        if (heredocs.some(({ heredoc }) => heredoc.body.pos >= to)) {
            return [text];
        }
        if (heredocs.some(({ one, heredoc }) => !isOnlyText(one, heredoc, text))) {
            apart.push(text.slice(from, to));
        }
        else if (placed.length === 0 || !onlyReads(placed, text.slice(from, to))) {
            together = after(together, without(text, from, to, heredocs.map(({ heredoc }) => heredoc.body)));
        }
    }
    return together === "" ? apart : [together, ...apart];
}
