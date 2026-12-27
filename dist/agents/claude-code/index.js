import { adapter } from "./adapter.js";
import { copies } from "./copies.js";
import { ID, LABEL, MODELS } from "./native.js";
import { startedIn } from "./marks.js";
import { transcripts } from "./transcript.js";
import { hooksOff } from "./switch.js";
import { writer } from "./writer.js";
export const claudeCode = {
    id: ID,
    label: LABEL,
    program: "claude",
    writer,
    adapter,
    models: MODELS,
    hooksOff,
    startedIn,
    // Claude Code reads AGENTS.md by itself only when no CLAUDE.md applies, and its documentation suggests a CLAUDE.md that
    // imports it with an @ line (code.claude.com/docs/en/memory).
    readsRulesBy: (rulesFile) => ({ file: "CLAUDE.md", line: `@${rulesFile}` }),
    transcripts,
    // claude --help: "--resume <session-id>, continues that" conversation.
    resumeCommand: (session) => `claude --resume ${session}`,
    copies,
};
