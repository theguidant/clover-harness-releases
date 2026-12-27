import { Moment, startedBy } from "../../contracts/moment.js";
import { sharedFile, wholeFile } from "../../files/project-files.js";
import { shellWord } from "../../invocation/invocation.js";
import { GUARD, GUARDED, hookScript, hookScriptPath, RUN, scriptCommand } from "../../hooks/start-script.js";
import { adapter } from "./adapter.js";
import { EDIT_TOOLS_MATCHER, HOOK_NAMES, HOOK_TOOLS, ID, LABEL, NESTING_SWITCH, SETTINGS_FILE, SKILLS_DIR } from "./native.js";
import { guardsShape, HOOKS_KEY, part, partText, withPart } from "./settings-file.js";
/** Claude Code puts the project folder in this variable when it runs a hook. */
const PROJECT_DIR = '"$CLAUDE_PROJECT_DIR"';
/** The script every hook entry starts, as Claude Code's shell reads it. */
const SCRIPT = `${PROJECT_DIR}/${shellWord(hookScriptPath(ID))}`;
/** One group of Claude Code's hooks with one command of the harness's in it, for the tools named or for every tool. */
function group(command, tools) {
    return { ...(tools === undefined ? {} : { matcher: tools }), [HOOKS_KEY]: [{ type: "command", command }] };
}
/**
 * Keeps the harness's hook entries in the project's Claude Code settings: one per moment in use, and before an action
 * one more on the tools that change a file, which refuses while the harness program cannot be started.
 * Every entry starts the one script the writer plans beside them, which works in a copy with nothing installed.
 * Puts each skill it is handed where Claude Code reads a project's skills, file by file.
 */
export const writer = {
    write({ items, place, settings, skills }) {
        const wanted = {};
        const cannotExpress = [];
        const hooked = [];
        for (const moment of Moment.options.filter((each) => startedBy(each) === "agent")) {
            const inUse = items.filter((item) => item.moments.includes(moment));
            const hookName = HOOK_NAMES.get(moment);
            if (hookName === undefined) {
                cannotExpress.push(...inUse.map((item) => `"${item.name}" at "${moment}"`));
            }
            else if (inUse.length > 0) {
                const command = (mode) => scriptCommand({ script: SCRIPT, mode, moment, agentId: ID, projectDir: PROJECT_DIR });
                hooked.push(moment);
                wanted[hookName] = [
                    group(command(RUN), HOOK_TOOLS.get(moment)),
                    ...(moment === GUARDED ? [group(command(GUARD), EDIT_TOOLS_MATCHER)] : []),
                ];
            }
        }
        const script = hooked.length === 0
            ? []
            : [
                wholeFile(hookScriptPath(ID), hookScript({ agentLabel: LABEL, adapter, moments: hooked, place, projectDir: PROJECT_DIR })),
            ];
        // Claude Code's own switch and rule, for the items that rely on the agent to refuse these by itself as well.
        const asked = (guard) => items.some((item) => item.guards?.includes(guard) === true);
        const guards = { nesting: asked("nested-sub-agents"), forkRule: asked("whole-conversation") && !settings.subAgentForks };
        const wantedOthers = guardsShape(guards.nesting ? NESTING_SWITCH : {}, guards.forkRule);
        const file = sharedFile(SETTINGS_FILE, {
            part: (text) => part(text, guards),
            wanted: partText(wanted, wantedOthers),
            withPart: (existing) => withPart(existing, wanted, guards),
        });
        const skillFiles = skills.flatMap((skill) => skill.files.map(({ path, text }) => wholeFile(`${SKILLS_DIR}/${skill.name}/${path}`, text)));
        return { files: [file, ...script, ...skillFiles], cannotExpress };
    },
};
