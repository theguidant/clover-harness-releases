import type { Task } from "../../harness/types.ts";
import { type WorkCard } from "../../rules/monitor.ts";
type $$ComponentProps = {
    chat: WorkCard | undefined;
    tasks: readonly Task[];
};
declare const ChatSteps: import("svelte").Component<$$ComponentProps, {}, "">;
type ChatSteps = ReturnType<typeof ChatSteps>;
export default ChatSteps;
