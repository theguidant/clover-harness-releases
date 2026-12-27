import type { Monitored } from "../../harness/types.ts";
export type ShownState = Monitored["state"] | Monitored["steps"][number]["state"];
type $$ComponentProps = {
    state: ShownState;
    percent: number | null;
    label: string;
    class?: string;
};
declare const ShareBar: import("svelte").Component<$$ComponentProps, {}, "">;
type ShareBar = ReturnType<typeof ShareBar>;
export default ShareBar;
