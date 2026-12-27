import type { Project } from "../harness/project.svelte.ts";
/** Which of a check's runs its panel lists: all of them, those that found something, or those the agent overrode. */
export type RunFilter = "all" | "findings" | "overrides";
/** The parts of a chat's panel. */
export type ChatTab = "steps" | "messages" | "blocked";
/** What the side panel can show. */
export type Target = 
/** With a time, the message sent last before it is opened. */
{
    kind: "chat";
    id: string;
    tab?: ChatTab;
    at?: number;
} | {
    kind: "work";
    id: string;
} | {
    kind: "task";
    id: string;
} | {
    kind: "check";
    id: string;
    runs?: RunFilter;
} | {
    kind: "decision";
    id: string;
} | {
    kind: "doc";
    id: string;
};
/** What the side panel shows, and the project it is in. */
export interface Inspected {
    project: Project;
    target: Target;
}
