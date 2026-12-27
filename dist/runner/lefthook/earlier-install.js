import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { readTextIfThere } from "../../files/json.js";
/**
 * Where an earlier harness noted a fingerprint of each hook file lefthook's install wrote, when lefthook came as an npm package.
 * Setup now writes the hook files itself and knows what they hold, so that note is taken away.
 */
export const OLD_NOTE = "info/harness-hooks";
/**
 * The fixed lines of lefthook's hook template before the body of its function that looks for lefthook.
 * Seen in the hook files lefthook 1 wrote for the earlier harness; the body differs by version and by machine.
 */
const LEFTHOOK_HEAD = [
    "#!/bin/sh",
    "",
    'if [ "$LEFTHOOK_VERBOSE" = "1" -o "$LEFTHOOK_VERBOSE" = "true" ]; then',
    "  set -x",
    "fi",
    "",
    'if [ "$LEFTHOOK" = "0" ]; then',
    "  exit 0",
    "fi",
    "",
    "call_lefthook()",
    "{",
];
/**
 * Whether a hook file is, as a whole, one lefthook's own install wrote when lefthook came as an npm package: the
 * template's fixed head, an indented function body, its closing brace, then only the line that hands this hook to it.
 * A file with any line of a person's outside that shape is the person's, even when it calls lefthook.
 */
export function lefthooks(text, hookName) {
    const lines = text.split("\n");
    const end = lines.indexOf("}");
    const head = lines.slice(0, LEFTHOOK_HEAD.length);
    const body = lines.slice(LEFTHOOK_HEAD.length, end);
    const tail = lines.slice(end + 1).filter((line) => line !== "");
    return (end >= LEFTHOOK_HEAD.length &&
        head.every((line, at) => line === LEFTHOOK_HEAD[at]) &&
        body.every((line) => line.startsWith("  ")) &&
        tail.length === 1 &&
        tail[0] === `call_lefthook run "${hookName}" "$@"`);
}
/**
 * The hooks lefthook's own install wrote that setup does not install. Each one looks for a lefthook that is no longer
 * there, so git would refuse every commit at it.
 */
export function leftOver(hooksDir, hookNames) {
    // git makes its hooks folder when it makes the repository; one taken away holds nothing left over.
    const entries = existsSync(hooksDir) ? readdirSync(hooksDir, { withFileTypes: true }) : [];
    return entries
        .filter((entry) => entry.isFile() && !hookNames.includes(entry.name))
        .map((entry) => entry.name)
        .filter((hookName) => {
        const text = readTextIfThere(join(hooksDir, hookName));
        return text !== undefined && lefthooks(text, hookName);
    });
}
