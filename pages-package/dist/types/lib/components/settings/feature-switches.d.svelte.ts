import type { PartSwitch } from "../../harness/types.ts";
import { type TurnedOff } from "../../rules/parts.ts";
interface Props {
    features: readonly PartSwitch[];
    parts: readonly PartSwitch[];
    off: TurnedOff;
    disabled: boolean;
    onchange: (off: TurnedOff) => void;
}
declare const FeatureSwitches: import("svelte").Component<Props, {}, "">;
type FeatureSwitches = ReturnType<typeof FeatureSwitches>;
export default FeatureSwitches;
