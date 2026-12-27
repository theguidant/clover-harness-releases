import * as z from "zod";
import { ActionKind } from "../contracts/event.js";
import { FilePatterns } from "../contracts/catalog.js";
import { Name } from "../contracts/name.js";
import { fitsPatterns } from "../files/patterns.js";
import { hasLoaded, noteLoaded } from "../state/loaded-skills.js";
import { allowed, defineCheck } from "./check.js";
const ALLOW = allowed();
/** The actions a skill can be required before. Never the loading of a skill, which nothing could then do. */
const Before = ActionKind.exclude(["load-skill"]);
/** Each action a skill can be required before, as AGENTS.md names it. */
const BEFORE_WORDS = {
    "start-sub-agent": "starting a sub-agent",
    "use-tool": "using a tool",
    "message-sub-agent": "sending a sub-agent a message",
    "run-command": "running a command",
    "change-file": "changing a file",
    "ask-user": "asking the user a question",
};
/**
 * Makes sure a skill is read before the work it is about: the action its options name is refused until the agent
 * that is about to act has loaded the skill in this session. Each agent loads it for itself, because a sub-agent
 * does not get what its main agent loaded. Loading a skill does not prove it was followed.
 */
export const requiredSkill = defineCheck({
    name: "required-skill",
    readsFiles: false,
    options: z
        .strictObject({
        skill: Name,
        /** The action that waits for the skill. */
        before: Before,
        /** For a change to a file: the files that wait for the skill, as patterns. Without them, every file waits. */
        files: FilePatterns.optional(),
    })
        .refine((options) => options.files === undefined || options.before === "change-file", "Files are named only for a change to a file."),
    onlyAt: ["before-action"],
    files: () => [],
    skills: ({ skill }) => [skill],
    rulesText: ({ skill, before, files }) => {
        const which = files === undefined ? "" : ` that fits ${files.map((pattern) => `\`${pattern}\``).join(" or ")}`;
        return `### The skill ${skill}\n- Load the skill \`${skill}\` before ${BEFORE_WORDS[before]}${which}. Until it is loaded, that is refused.`;
    },
    work(event, { skill, before, files }) {
        const { action, bySubAgent, projectDir, session } = event;
        if (action.kind === "load-skill") {
            if (action.skill === skill) {
                noteLoaded(projectDir, session, bySubAgent, skill);
            }
            return ALLOW;
        }
        if (action.kind !== before || hasLoaded(projectDir, session, bySubAgent, skill)) {
            return ALLOW;
        }
        if (action.kind === "change-file" && files !== undefined && !action.files.some((file) => fitsPatterns(file, files))) {
            return ALLOW;
        }
        return {
            answer: {
                kind: "block",
                message: `Load the skill "${skill}" first, then try this again. It holds this project's rules for what you are about to do.`,
            },
            rules: ["skill-not-loaded"],
            facts: {},
        };
    },
});
