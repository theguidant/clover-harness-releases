import type { Snippet } from "svelte";
import { type WorkCard } from "../../rules/monitor.ts";
import { type WorkStep } from "../../rules/monitor-states.ts";
type $$ComponentProps = {
    card: WorkCard;
    step: WorkStep;
    children: Snippet;
};
declare const StepStateMenu: import("svelte").Component<$$ComponentProps, {}, "">;
type StepStateMenu = ReturnType<typeof StepStateMenu>;
export default StepStateMenu;
