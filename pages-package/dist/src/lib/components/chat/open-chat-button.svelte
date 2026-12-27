<script lang="ts">
  import ExternalLink from "@lucide/svelte/icons/external-link";
  import { Button } from "../ui/button/index.js";
  import { SessionActions } from "../../harness/session-action.svelte.js";
  import { takes, type AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";

  /** Brings a chat to the front in the program it runs in. Nothing for a chat no program can bring up. */
  let { session, variant = "outline" }: { session: AgentSession; variant?: "outline" | "default" } = $props();
  const actions = new SessionActions();
  const { host } = $derived(session.view);
</script>

{#if host !== null && takes(session, "show")}
  <Button size="xs" {variant} disabled={actions.busy} title={m.agent_open({ host: host.label })} onclick={() => void actions.act(session.id, "show")}>
    <ExternalLink />
    {actions.busy ? m.agent_opening() : host.opens === "workspace" ? m.agent_open_workspace() : m.monitor_open_chat()}
  </Button>
{/if}
