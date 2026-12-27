import { existsSync } from "node:fs";
import { join } from "node:path";
import { stringify } from "yaml";
import { canBlockAt } from "../../contracts/moment.js";
import { wholeFile, WRITTEN_BY } from "../../files/project-files.js";
import { checkArguments, READY_COMMAND } from "../../invocation/invocation.js";
import { startCommand } from "../../invocation/start-script.js";
/**
 * The names lefthook reads a file under: a place, a name and a format. One of them is the harness's.
 * lefthook 2.3.2's \`dump\` reads a local file at every one of these, and at no other place tried
 * (\`.config/.\`, \`.github/\`, \`.lefthook/\`). The variable LEFTHOOK_CONFIG is kept from lefthook when it starts.
 */
const PLACES = ["", ".", ".config/"];
const NAMES = ["lefthook", "lefthook-local"];
const FORMATS = ["yml", "yaml", "toml", "json", "jsonc"];
/** lefthook reads its settings from this file in the project folder: the first name it looks for. */
export const CONFIG_FILE = "lefthook.yml";
/** lefthook's own names for git's hooks, by the moment each one stands for. */
export const GIT_HOOKS = new Map([
    ["at-commit", "pre-commit"],
    ["commit-message", "commit-msg"],
    ["at-push", "pre-push"],
]);
/** What lefthook passes on to a check of each moment, from git's own arguments: for the message, the file it is in. */
const PASSED_ON = { "commit-message": "{1}", "at-push": '"{2}"' };
/**
 * What one git hook runs. First the harness is asked whether the checks can run at all; when they
 * cannot, lefthook stops there ("piped") and the reason is told once, not once per check.
 * Then every check runs, and each one that fails is told. At a moment where nothing is stopped, such as a push,
 * the checks run alone: each tells what went wrong and lets the work go on.
 */
function hookOf(harness, checks, blocks) {
    const group = { name: "checks", group: { jobs: checks } };
    return blocks ? { piped: true, jobs: [{ name: "harness ready", run: `${harness} ${READY_COMMAND}` }, group] } : { jobs: [group] };
}
/**
 * The lefthook file for the checks that are on: one job per check at each moment git starts,
 * each job calling the harness for that one check, through the project's start script. lefthook runs a job in the
 * project's folder. Nothing when no check is on at such a moment.
 */
export function configFor(items) {
    const harness = startCommand;
    const hooks = {};
    for (const [moment, hookName] of GIT_HOOKS) {
        const checks = items
            .filter((item) => item.moments.includes(moment))
            .map((item) => {
            const passed = PASSED_ON[moment];
            return { name: item.name, run: [harness, checkArguments(item.name, moment), ...(passed === undefined ? [] : [passed])].join(" ") };
        });
        if (checks.length > 0) {
            hooks[hookName] = hookOf(harness, checks, canBlockAt(moment));
        }
    }
    const hookNames = Object.keys(hooks);
    if (hookNames.length === 0) {
        return undefined;
    }
    const settings = {
        /** Only setup installs git's hooks. Without this, lefthook writes its own over them at a commit after this file changed. */
        no_auto_install: true,
        /** Show a check's own words when it fails, and nothing when all pass. */
        output: ["failure", "execution_out"],
        ...hooks,
    };
    const file = wholeFile(CONFIG_FILE, `${WRITTEN_BY}\n${stringify(settings, { lineWidth: 0 })}`);
    return { file, hookNames };
}
/**
 * No other lefthook file may lie in the project. lefthook lays a "local" file over the main one,
 * so one line in it switches every check at a commit off; with two main files it reads one, and does not say which.
 * Such a file is a person's, so setup does not remove it: it stops and names it. git's hook refuses the commit while it is there.
 */
export const noOtherFile = (projectDir) => {
    const others = PLACES.flatMap((place) => NAMES.flatMap((name) => FORMATS.map((format) => `${place}${name}.${format}`))).filter((path) => path !== CONFIG_FILE && existsSync(join(projectDir, path)));
    if (others.length === 0) {
        return undefined;
    }
    return {
        text: `Besides ${CONFIG_FILE}, lefthook would also read: ${others.join(", ")}. ` +
            "Such a file can switch the checks at a commit off. Move it away, then run setup again.",
    };
};
