import type { Moment } from "../../contracts/moment.js";
export declare const ID = "claude-code";
export declare const LABEL = "Claude Code";
/** Prompts that start a turn without a person: a background task's report, a scheduled task. */
export declare const SELF_SENT: readonly string[];
/** Claude Code's settings files, relative to the project folder. The user's own file has the same path under the home folder. */
export declare const SETTINGS_FILE = ".claude/settings.json";
export declare const LOCAL_SETTINGS_FILE = ".claude/settings.local.json";
/** The model names Claude Code's tool for starting a sub-agent accepts. */
export declare const MODELS: readonly string[];
/** Claude Code's tool that starts a sub-agent, and the sub-agent type that hands it the whole conversation. */
export declare const START_TOOL = "Agent";
export declare const FORK_TYPE = "fork";
/** Claude Code's tool that sends a message to a sub-agent that is already running. */
export declare const MESSAGE_TOOL = "SendMessage";
/** Claude Code's tool that loads a skill, and the folder it reads a project's skills from. */
export declare const SKILL_TOOL = "Skill";
/** The tool that puts a question to the user in a box and waits for the answer. */
export declare const QUESTION_TOOL = "AskUserQuestion";
export declare const SKILLS_DIR = ".claude/skills";
/** Claude Code's tool that runs a shell command, and its tool that watches one, or else an address, in the background. */
export declare const SHELL_TOOL = "Bash";
export declare const WATCH_TOOL = "Monitor";
/** Claude Code's own switch for how deep sub-agents may start others: at 1, a sub-agent starts none. */
export declare const NESTING_SWITCH: Readonly<Record<string, string>>;
/** Claude Code's own rule that refuses a fork before it starts. */
export declare const FORK_RULE = "Agent(fork)";
/** The moments Claude Code can hook in this version of the harness. */
export declare const HOOK_NAMES: ReadonlyMap<Moment, string>;
/** Claude Code's tools that change a file. */
export declare const EDIT_TOOLS: readonly string[];
/** How a hook entry names several tools it is for. */
export declare const EDIT_TOOLS_MATCHER: string;
/** The tools a moment's hook is for, where Claude Code would else run it for every tool: its tools that change a file. */
export declare const HOOK_TOOLS: ReadonlyMap<Moment, string>;
