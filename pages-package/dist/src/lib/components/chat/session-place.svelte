<script lang="ts">
  import AppWindow from "@lucide/svelte/icons/app-window";
  import type { AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";

  /**
   * Where a session runs: the program, and the workspace and tab it is open in when the program says so. Nothing for a
   * session in a plain terminal or one the hooks never noted.
   */
  let { session }: { session: AgentSession } = $props();
  const { host } = $derived(session.view);
</script>

{#if host !== null}
  <span class="inline-flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
    <AppWindow class="size-3 shrink-0" />
    <span class="truncate">{host.where === null ? m.panel_runs_in({ host: host.label }) : m.panel_open_in_where({ host: host.label, where: host.where })}</span>
  </span>
{/if}
