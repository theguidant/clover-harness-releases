/** Signs that end one command and start the next, outside quotes. A `$(` ends a word at its `(`. */
const BETWEEN = new Set([";", "&", "|", "\n", "(", ")", "`"]);
/** Words before the program that only change how it runs: they are passed over to reach the program. */
const WRAPPERS = new Set([
    "sudo",
    "env",
    "nohup",
    "time",
    "command",
    "exec",
    "nice",
]);
/** The shell's own words that come before a command, in a loop, a condition or a group: passed over to reach the program. */
const BEFORE_COMMAND = new Set([
    "do",
    "then",
    "else",
    "elif",
    "if",
    "while",
    "until",
    "!",
    "{",
]);
/** Shells that run the text after `-c`, such as `bash -lc "..."`, or the file they are handed. */
export const SHELLS = new Set(["sh", "bash", "zsh", "ksh", "dash"]);
/** PowerShell, which runs the text after `-Command` or `-c`. */
const POWERSHELLS = new Set(["pwsh", "powershell"]);
/** Command substitutions inside double quotes, which the shell still runs: `$(...)` and backticks. */
const SUBSTITUTION = /\$\(([^)]*)\)|`([^`]*)`/g;
/** A program as it is named: without its folder and without `.exe`. Windows and PowerShell ignore case, so case is dropped. */
export function programName(word) {
    return (word.split(/[/\\]/).pop() ?? word)
        .replace(/\.exe$/i, "")
        .toLowerCase();
}
function piecesOf(text) {
    const commands = [[]];
    let word;
    let quoted = "";
    const endWord = () => {
        if (word !== undefined) {
            commands
                .at(-1)
                ?.push(quoted === "" ? { word } : { word, doubleQuoted: quoted });
        }
        word = undefined;
        quoted = "";
    };
    for (let at = 0; at < text.length; at += 1) {
        const sign = text.charAt(at);
        if (sign === "'" || sign === '"') {
            const end = text.indexOf(sign, at + 1);
            const inside = text.slice(at + 1, end === -1 ? text.length : end);
            word = (word ?? "") + inside;
            quoted += sign === '"' ? inside : "";
            at = end === -1 ? text.length : end;
        }
        else if (BETWEEN.has(sign)) {
            endWord();
            commands.push([]);
        }
        else if (/\s/.test(sign)) {
            endWord();
        }
        else {
            word = (word ?? "") + sign;
        }
    }
    endWord();
    return commands;
}
/** The words from the program on: assignments such as `A=1`, wrappers such as `sudo`, and their options passed over. */
function fromProgram(words) {
    let at = 0;
    while (at < words.length) {
        const word = words[at] ?? "";
        const isWrapper = WRAPPERS.has(programName(word)) || BEFORE_COMMAND.has(word);
        if (!isWrapper &&
            !/^[A-Za-z_][A-Za-z0-9_]*=/.test(word) &&
            !word.startsWith("-")) {
            break;
        }
        at += 1;
    }
    return words.slice(at);
}
/** The text a shell or PowerShell is handed to run, such as the script of `bash -c "..."`; undefined for any other program. */
function handedText(words) {
    const program = programName(words[0] ?? "");
    if (SHELLS.has(program)) {
        const flag = words.findIndex((word) => /^-[a-z]*c[a-z]*$/.test(word));
        return flag === -1 ? undefined : words[flag + 1];
    }
    if (POWERSHELLS.has(program)) {
        const flag = words.findIndex((word) => /^-(c|command)$/i.test(word));
        return flag === -1 ? undefined : words.slice(flag + 1).join(" ");
    }
    return undefined;
}
/** Programs that start a command inside a container. */
const CONTAINER_PROGRAMS = new Set(["docker", "podman"]);
/** Their options that take no word after them. Every other option takes one, unless it holds its value after `=`. */
const CONTAINER_SWITCHES = /^(-[ditPqT]+|--(detach|interactive|tty|no-tty|privileged|rm|init|read-only|publish-all|quiet|quiet-pull|build|no-deps|service-ports|use-aliases|remove-orphans)|--.+=.*)$/;
/** Where the first word that is no option stands, from a place on. */
function pastOptions(words, from) {
    let at = from;
    while (words[at]?.startsWith("-") === true) {
        at += CONTAINER_SWITCHES.test(words[at] ?? "") ? 1 : 2;
    }
    return at;
}
/** The command a container program starts inside a container, such as `psql` in `docker exec db psql`; no words for any other command. */
function insideContainer(words) {
    if (!CONTAINER_PROGRAMS.has(programName(words[0] ?? ""))) {
        return [];
    }
    let action = pastOptions(words, 1);
    if (words[action] === "compose" || words[action] === "container") {
        action = pastOptions(words, action + 1);
    }
    const starts = words[action] === "exec" || words[action] === "run";
    return starts
        ? fromProgram(words.slice(pastOptions(words, action + 1) + 1))
        : [];
}
/** True when the command starts with the prefix's words. Case is dropped, as Windows and PowerShell drop it. */
export function startsWith(words, prefix) {
    const wanted = prefix.split(" ");
    return wanted.every((word, at) => programName(words[at] ?? "") === programName(word));
}
/**
 * Every simple command a command line runs, each as its words from the program on: split at `;`, `&&`, `||`, `|`, line ends and
 * subshells, and read into the text handed to a shell by `-c`, into what is started inside a container and into command substitutions in double quotes.
 * A command a variable holds, or one a script runs, is not found here.
 */
export function simpleCommands(text) {
    return piecesOf(text).flatMap((pieces) => {
        const inQuotes = pieces.flatMap((piece) => [...(piece.doubleQuoted ?? "").matchAll(SUBSTITUTION)].flatMap((match) => simpleCommands(match[1] ?? match[2] ?? "")));
        const words = fromProgram(pieces.flatMap((piece) => (piece.word === undefined ? [] : [piece.word])));
        const started = [words, insideContainer(words)].filter(({ length }) => length > 0);
        const handed = started.flatMap((command) => simpleCommands(handedText(command) ?? ""));
        return [...started, ...handed, ...inQuotes];
    });
}
