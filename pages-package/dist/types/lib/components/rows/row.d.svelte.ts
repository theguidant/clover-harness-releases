import type { Snippet } from "svelte";
declare const Row: import("svelte").Component<{
    edge?: "stop" | "wait";
    actions?: Snippet;
    children: Snippet;
}, {}, "">;
type Row = ReturnType<typeof Row>;
export default Row;
