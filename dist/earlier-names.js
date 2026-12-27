/**
 * The names of Clover Harness up to version 0.11, when it was called the agent harness. What such a version put on a
 * machine or in a project is known by them, so that this version takes it over.
 */
/** The name of its package, and of its folder inside the user's data folder. */
export const EARLIER_NAME = "agent-harness";
/** The line at the top of a file it wrote whole. */
export const EARLIER_WRITTEN_BY = "# Written by the agent harness. Change it through the harness's setup command.";
/** The marks around its part of a project's rules file. */
export const EARLIER_PART_MARKS = { start: "<!-- AGENT-HARNESS RULES START -->", end: "<!-- AGENT-HARNESS RULES END -->" };
/** The second line of the command it put on a machine. */
export const EARLIER_COMMAND_MARK = "# The agent harness's command, put here by its add script, which replaces it on each run.";
