import type { Snippet } from "svelte";
import type { Project } from "../harness/project.svelte.ts";
type $$ComponentProps = {
    project: Project;
    children: Snippet;
};
declare const ProjectScope: import("svelte").Component<$$ComponentProps, {}, "">;
type ProjectScope = ReturnType<typeof ProjectScope>;
export default ProjectScope;
