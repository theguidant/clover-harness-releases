/**
 * The texts in a shell command that can run something, for a reader that takes a heredoc's text for commands, or a new line for a space.
 * Commands on lines of their own get a `;` between them. Text that only gets shown, written to a file or used as a commit's message
 * is left out, and so are searches. A command that hands text to a program, such as `python3 - <<'E'`, comes as a text of its own.
 * When it is not certain what a text does, it stays in; a command that cannot be read comes back whole.
 */
export declare function runnableTexts(text: string): string[];
