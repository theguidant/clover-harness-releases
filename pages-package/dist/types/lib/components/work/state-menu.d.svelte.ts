import type { Snippet } from "svelte";
type $$ComponentProps = {
    title: string;
    state: string;
    align: "start" | "end";
    class?: string;
    items: Snippet;
    children: Snippet;
};
declare const StateMenu: import("svelte").Component<$$ComponentProps, {}, "">;
type StateMenu = ReturnType<typeof StateMenu>;
export default StateMenu;
