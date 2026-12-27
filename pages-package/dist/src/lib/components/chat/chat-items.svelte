<script lang="ts">
  import CirclePause from "@lucide/svelte/icons/circle-pause";
  import Copy from "@lucide/svelte/icons/copy";
  import MessageSquare from "@lucide/svelte/icons/message-square";
  import MessagesSquare from "@lucide/svelte/icons/messages-square";
  import Square from "@lucide/svelte/icons/square";
  import { DropdownMenuItem } from "../ui/dropdown-menu/index.js";
  import { copy } from "../../harness/change.js";
  import type { SessionActions } from "../../harness/session-action.svelte.js";
  import type { HostAction } from "../../harness/types.js";
  import { takes, type AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";
  import WhyGreyedOut from "./why-greyed-out.svelte";

  /** What can be done to a chat, as items of a menu. A message and a stop are asked about first, beside the menu, which closes when an item is chosen. */
  let { session, actions, onask }: { session: AgentSession; actions: SessionActions; onask: (asking: "send" | "stop") => void } = $props();
  const { copies, resume } = $derived(session.view);
  const off = (action: HostAction): boolean => actions.busy || !takes(session, action);
  const copyResume = (command: string): void => void copy(command, { done: m.agent_resume_copied(), failed: m.agent_resume_copy_failed(), about: command });
</script>

<DropdownMenuItem disabled={off("send")} onSelect={() => onask("send")}><MessageSquare /> {m.agent_send()}</DropdownMenuItem>
<DropdownMenuItem disabled={off("interrupt")} title={m.agent_pause_help()} onSelect={() => void actions.act(session.id, "interrupt")}><CirclePause /> {m.agent_pause()}</DropdownMenuItem>
<DropdownMenuItem disabled={off("stop")} onSelect={() => onask("stop")}><Square /> {m.agent_stop()}</DropdownMenuItem>
{#if copies}
  <DropdownMenuItem title={m.side_open_help()} onSelect={() => void actions.act(session.id, "side")}><MessagesSquare /> {m.side_open()}</DropdownMenuItem>
{/if}
{#if resume !== null}
  <DropdownMenuItem title={resume} onSelect={() => copyResume(resume)}><Copy /> {m.agent_resume_copy()}</DropdownMenuItem>
{/if}
{#if !takes(session, "send") || !takes(session, "interrupt") || !takes(session, "stop")}<WhyGreyedOut {session} />{/if}
