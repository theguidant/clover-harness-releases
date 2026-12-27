import type { Snippet } from "svelte";
import { type WorkCard } from "../../rules/monitor.ts";
type $$ComponentProps = {
    card: WorkCard;
    plain?: boolean;
    children: Snippet;
};
declare const WorkStateMenu: import("svelte").Component<$$ComponentProps, {}, "">;
type WorkStateMenu = ReturnType<typeof WorkStateMenu>;
export default WorkStateMenu;
