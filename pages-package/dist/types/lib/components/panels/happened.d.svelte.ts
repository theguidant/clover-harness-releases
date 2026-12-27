import type { Monitored, WorkDetails } from "../../harness/types.ts";
type Line = WorkDetails["lines"][number];
type $$ComponentProps = {
    line: Line;
    work: Monitored;
};
declare const Happened: import("svelte").Component<$$ComponentProps, {}, "">;
type Happened = ReturnType<typeof Happened>;
export default Happened;
