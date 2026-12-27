import type { AgentSession } from "../../rules/derive.ts";
import { type WorkCard } from "../../rules/monitor.ts";
type $$ComponentProps = {
    session?: AgentSession | undefined;
    card?: WorkCard;
};
declare const MoreMenu: import("svelte").Component<$$ComponentProps, {}, "">;
type MoreMenu = ReturnType<typeof MoreMenu>;
export default MoreMenu;
