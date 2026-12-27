import { relative, sep } from "node:path";
import { shellLiteral, shellWord } from "../invocation/invocation.js";
import { STARTERS_DIR } from "../invocation/place.js";
import { PACKAGE_DIR, TOOLS_DIR } from "../package.js";
import { INSTALL_ARGS, KEPT_IN_FOLDER, OWN_PREFIX, PROGRAM_NAME, programParts } from "./mise.js";
/**
 * mise's own starter for the pinned mise, in a version's program folder: the script `mise generate install-script` writes.
 * It has the name of mise's program, since mise reads the name it was started by.
 */
export const MISE_STARTER = `${STARTERS_DIR}/${PROGRAM_NAME}`;
/** The tool list's folder inside a version's program folder, with forward slashes. */
const LIST_IN_VERSION = relative(PACKAGE_DIR, TOOLS_DIR).split(sep).join("/");
const NO_BASH = "The Node Clover Harness runs on cannot be fetched: the fetch needs bash, and no bash program is on the PATH.";
/** A place under the shared folder, as the script reads it. */
function underShared(parts) {
    return `"$shared"/${shellWord(parts.join("/"))}`;
}
/**
 * The script, kept in a version's program folder, that puts the Node the harness runs on into the shared folder on a
 * machine that has neither mise nor that Node. It runs before the harness program can, so it is a shell script. It
 * sets the variables the harness runs mise with, from the same list, and has mise install the Node on the harness's
 * tool list. A mise that is not there is fetched first by mise's own starter, to a place of this run's own, and put
 * where the harness keeps it in one step, so two fetches at once never write the same file.
 */
export function nodeStarter(pin) {
    const install = `--cd "$list" ${INSTALL_ARGS.join(" ")} node`;
    return [
        "#!/bin/sh",
        "# Written by Clover Harness when this version was released. It is part of the version: do not change it.",
        "# Puts the Node the harness runs on into the shared folder named as its one argument, on a machine that has",
        "# neither mise nor that Node. mise's own starter beside this script fetches the pinned mise when it is not",
        "# there, and mise installs the Node on the harness's tool list, checked against the list's lock file.",
        "set -eu",
        "shared=$1",
        'case "$0" in',
        "  */*) here=${0%/*} ;;",
        "  *) here=. ;;",
        "esac",
        'here=$(CDPATH= cd -- "$here" && pwd)',
        `list=$(CDPATH= cd -- "$here"/../${shellWord(LIST_IN_VERSION)} && pwd)`,
        "# The person's own mise variables are dropped, and every folder mise keeps is inside the shared folder.",
        `for name in $(env | sed -n 's/^\\(${OWN_PREFIX}[A-Za-z0-9_]*\\)=.*/\\1/p'); do`,
        '  unset "$name"',
        "done",
        ...KEPT_IN_FOLDER.map(([name, ...parts]) => `export ${name}=${underShared(parts)}`),
        'export MISE_TRUSTED_CONFIG_PATHS="$list"',
        'export MISE_CEILING_PATHS="${list%/*}"',
        "export MISE_YES=1",
        'mkdir -p "$HOME"',
        `mise=${underShared(programParts(pin))}`,
        'if [ -x "$mise" ]; then',
        `  exec "$mise" ${install}`,
        "fi",
        "if ! command -v bash >/dev/null 2>&1; then",
        `  printf '%s\\n' ${shellLiteral(NO_BASH)} >&2`,
        "  exit 1",
        "fi",
        "# mise's starter writes the program to the place it is told, piece by piece. Two fetches at once would write the",
        "# same file, so each is told a place of its own beside the real one, and puts its file there in one step.",
        'part="$mise".$$.part',
        "trap 'rm -f \"$part\"' EXIT",
        `MISE_INSTALL_PATH="$part" bash "$here"/${PROGRAM_NAME} ${install}`,
        'mv -f "$part" "$mise"',
        "",
    ].join("\n");
}
