import { type WorkCard } from "../../rules/monitor.ts";
import { type WorkStep } from "../../rules/monitor-states.ts";
type $$ComponentProps = {
    step: WorkStep;
    of: WorkCard;
    held: readonly WorkCard[];
};
declare const StepRow: import("svelte").Component<$$ComponentProps, {}, "">;
type StepRow = ReturnType<typeof StepRow>;
export default StepRow;
