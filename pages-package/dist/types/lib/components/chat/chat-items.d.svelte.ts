import type { SessionActions } from "../../harness/session-action.svelte.ts";
import { type AgentSession } from "../../rules/derive.ts";
type $$ComponentProps = {
    session: AgentSession;
    actions: SessionActions;
    onask: (asking: "send" | "stop") => void;
};
declare const ChatItems: import("svelte").Component<$$ComponentProps, {}, "">;
type ChatItems = ReturnType<typeof ChatItems>;
export default ChatItems;
