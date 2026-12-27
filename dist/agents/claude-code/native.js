export const ID = "claude-code";
export const LABEL = "Claude Code";
/** Prompts that start a turn without a person: a background task's report, a scheduled task. */
export const SELF_SENT = ["<task-notification", "<scheduled-task"];
/** Claude Code's settings files, relative to the project folder. The user's own file has the same path under the home folder. */
export const SETTINGS_FILE = ".claude/settings.json";
export const LOCAL_SETTINGS_FILE = ".claude/settings.local.json";
/** The model names Claude Code's tool for starting a sub-agent accepts. */
export const MODELS = ["opus", "sonnet", "haiku"];
/** Claude Code's tool that starts a sub-agent, and the sub-agent type that hands it the whole conversation. */
export const START_TOOL = "Agent";
export const FORK_TYPE = "fork";
/** Claude Code's tool that sends a message to a sub-agent that is already running. */
export const MESSAGE_TOOL = "SendMessage";
/** Claude Code's tool that loads a skill, and the folder it reads a project's skills from. */
export const SKILL_TOOL = "Skill";
/** The tool that puts a question to the user in a box and waits for the answer. */
export const QUESTION_TOOL = "AskUserQuestion";
export const SKILLS_DIR = ".claude/skills";
/** Claude Code's tool that runs a shell command, and its tool that watches one, or else an address, in the background. */
export const SHELL_TOOL = "Bash";
export const WATCH_TOOL = "Monitor";
/** Claude Code's own switch for how deep sub-agents may start others: at 1, a sub-agent starts none. */
export const NESTING_SWITCH = { CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH: "1" };
/** Claude Code's own rule that refuses a fork before it starts. */
export const FORK_RULE = `${START_TOOL}(${FORK_TYPE})`;
/** Claude Code's own names for its hooks. */
const HOOK = { start: "SessionStart", prompt: "UserPromptSubmit", action: "PreToolUse", edit: "PostToolUse", finish: "Stop" };
/** The moments Claude Code can hook in this version of the harness. */
export const HOOK_NAMES = new Map([
    ["session-start", HOOK.start],
    ["each-prompt", HOOK.prompt],
    ["before-action", HOOK.action],
    ["after-edit", HOOK.edit],
    ["on-finish", HOOK.finish],
]);
/** Claude Code's tools that change a file. */
export const EDIT_TOOLS = ["Edit", "Write", "NotebookEdit"];
/** How a hook entry names several tools it is for. */
export const EDIT_TOOLS_MATCHER = EDIT_TOOLS.join("|");
/** The tools a moment's hook is for, where Claude Code would else run it for every tool: its tools that change a file. */
export const HOOK_TOOLS = new Map([["after-edit", EDIT_TOOLS_MATCHER]]);
