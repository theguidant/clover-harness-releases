import { ADD_SCRIPT, addCommand, COMMAND_NAME } from "../invocation/add-script.js";
import { APP_COMMAND, DASHBOARD_COMMAND, UPDATE_WORD } from "../invocation/invocation.js";
import { sshSetting } from "../invocation/ssh-setting.js";
/** The file a person reads first on the releases branch. */
export const README = "README.md";
/** What a machine does that signs in to the repository's host with an SSH key only. Nothing for an address that setting does not fit. */
function forSshKeys(releases) {
    const ssh = sshSetting(releases);
    if (ssh === undefined) {
        return [];
    }
    return [
        `On a machine that signs in to ${ssh.host} with an SSH key only, run this once first. It makes git read the HTTPS addresses of ${ssh.host} over SSH.`,
        "",
        `    ${ssh.command}`,
        "",
    ];
}
/** What the README of a release says: what the repository holds, and the one line that adds the harness to a project. */
export function readme(releases) {
    return [
        "# Clover Harness releases",
        "",
        "Each commit of this branch is one version of Clover Harness as a machine runs it: the built program, its catalog and the scripts that put it on a machine. The source is on the other branches.",
        "",
        "## Adding the harness to a project",
        "",
        "Run this in the project's folder, in a terminal:",
        "",
        `    ${addCommand(releases)}`,
        "",
        `The line fetches the newest commit of this branch and runs \`${ADD_SCRIPT}\` from there. The script does four things.`,
        "",
        "1. It moves the copy to your own data folder, `~/.local/share/clover-harness` unless `XDG_DATA_HOME` names another. This happens once for each version.",
        "2. It fetches the Node the harness runs on into the same folder. This happens once on a machine and can take a few minutes.",
        `3. It puts the \`${COMMAND_NAME}\` command in \`~/.local/bin\`, unless \`XDG_BIN_HOME\` names another folder. When that folder is not on your PATH, it prints the line to add to your shell's settings; it changes none of them itself.`,
        "4. It runs the harness's setup in the project, which asks its questions in the terminal.",
        "",
        `After the first time, \`${COMMAND_NAME} add\` in a project's folder does the same with the newest version.`,
        "",
        `\`${COMMAND_NAME} ${UPDATE_WORD}\`, in any folder, puts the newest version on your machine for the dashboard and the app, and runs its setup in every project on your machine. Commit the harness files it changes in each project.`,
        "",
        `\`${COMMAND_NAME} ${DASHBOARD_COMMAND}\`, in any folder, opens the dashboard of all your projects in the browser. On a Mac, \`${COMMAND_NAME} ${APP_COMMAND}\` opens it as an app.`,
        "",
        "The dashboard's server and the app write their logs in the same data folder, in `logs/harness` and `logs/app`, a file per day.",
        "",
        "Commit what setup writes. A copy of the project on another machine then fetches the harness by itself, the first time the harness runs there.",
        "",
        "The line needs git, signed in so that it may read this repository.",
        "",
        ...forSshKeys(releases),
        "## Moving a project from an earlier version",
        "",
        `Run \`${COMMAND_NAME} add\`, or the same line, in the project's folder.`,
        "",
    ].join("\n");
}
