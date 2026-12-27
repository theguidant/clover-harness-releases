import type { CheckInfo } from "../../harness/types.ts";
import type { RunFilter } from "../../rules/targets.ts";
type $$ComponentProps = {
    check: CheckInfo;
    runs?: RunFilter | undefined;
};
declare const CheckPanel: import("svelte").Component<$$ComponentProps, {}, "">;
type CheckPanel = ReturnType<typeof CheckPanel>;
export default CheckPanel;
