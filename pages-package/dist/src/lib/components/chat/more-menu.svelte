<script lang="ts">
  import Ellipsis from "@lucide/svelte/icons/ellipsis";
  import ConfirmDialog from "../confirm-dialog.svelte";
  import { Button } from "../ui/button/index.js";
  import { DropdownMenu, DropdownMenuContent, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu/index.js";
  import { SessionActions } from "../../harness/session-action.svelte.js";
  import type { AgentSession } from "../../rules/derive.js";
  import { canDismiss, canMark, type WorkCard } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import ChatItems from "./chat-items.svelte";
  import SendDialog from "./send-dialog.svelte";
  import WorkItems from "./work-items.svelte";

  /** Everything else that can be done to a chat, to a piece of work, or to both. Nothing when there is nothing to do. */
  let { session, card }: { session?: AgentSession | undefined; card?: WorkCard } = $props();
  const actions = new SessionActions();
  let sending = $state(false);
  let stopping = $state(false);
  const ofWork = $derived(card !== undefined && (canMark(card) || canDismiss(card) || card.work.dismissed) ? card : undefined);

  function ask(asking: "send" | "stop"): void {
    sending = asking === "send";
    stopping = asking === "stop";
  }
</script>

{#if session !== undefined || ofWork !== undefined}
  <DropdownMenu>
    <DropdownMenuTrigger>
      {#snippet child({ props })}<Button {...props} size="xs" variant="outline"><Ellipsis /> {m.common_more()}</Button>{/snippet}
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-56">
      {#if ofWork !== undefined}<WorkItems card={ofWork} />{/if}
      {#if session !== undefined && ofWork !== undefined}<DropdownMenuSeparator />{/if}
      {#if session !== undefined}<ChatItems {session} {actions} onask={ask} />{/if}
    </DropdownMenuContent>
  </DropdownMenu>
{/if}
{#if session !== undefined}
  <SendDialog {session} bind:open={sending} />
  <ConfirmDialog
    bind:open={stopping}
    title={m.owner_stop_title({ name: session.name })}
    consequence={m.owner_stop_consequence()}
    action={m.agent_stop()}
    onconfirm={() => void actions.act(session.id, "stop")}
  />
{/if}
