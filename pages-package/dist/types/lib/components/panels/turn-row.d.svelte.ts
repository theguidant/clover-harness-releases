import { type Turn } from "../../rules/turns.ts";
type $$ComponentProps = {
    turn: Turn;
    expanded: boolean;
    focusAt: number | undefined;
    ontoggle: () => void;
};
declare const TurnRow: import("svelte").Component<$$ComponentProps, {}, "">;
type TurnRow = ReturnType<typeof TurnRow>;
export default TurnRow;
