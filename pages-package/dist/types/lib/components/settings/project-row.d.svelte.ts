import type { KnownProject, NewestRelease } from "../../harness/types.ts";
type $$ComponentProps = {
    project: KnownProject;
    release: NewestRelease | undefined;
};
declare const ProjectRow: import("svelte").Component<$$ComponentProps, {}, "">;
type ProjectRow = ReturnType<typeof ProjectRow>;
export default ProjectRow;
