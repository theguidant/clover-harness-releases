import type { STEP_MARKS } from "../../harness/marking.svelte.ts";
type $$ComponentProps = {
    as: (typeof STEP_MARKS)[number];
    onmark: () => void;
};
declare const MarkItem: import("svelte").Component<$$ComponentProps, {}, "">;
type MarkItem = ReturnType<typeof MarkItem>;
export default MarkItem;
