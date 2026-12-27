import type { LucideIcon } from "@lucide/svelte";
import type { Snippet } from "svelte";
type $$ComponentProps = {
    time: string;
    icon: LucideIcon;
    children: Snippet;
};
declare const TimedRow: import("svelte").Component<$$ComponentProps, {}, "">;
type TimedRow = ReturnType<typeof TimedRow>;
export default TimedRow;
