<script lang="ts">
  import { useReading } from "../../harness/use-reading.svelte.js";
  import type { AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";

  /** Why some actions of a chat are greyed out. Shown while the menu is open, so the programs are read only then. */
  let { session }: { session: AgentSession } = $props();
  const hosts = useReading((harness) => harness.hosts.list(), { parts: [] });
  const { host, noted } = $derived(session.view);
  const labels = $derived([...new Set(hosts.value?.map(({ label }) => label))].join(", "));
</script>

<p class="px-1.5 py-1 text-xs text-muted-foreground">
  {#if !noted}
    {m.agent_not_noted()}
  {:else if host !== null}
    {m.agent_not_offered({ host: host.label })}
  {:else}
    {labels === "" ? m.agent_plain_terminal_reading() : m.agent_plain_terminal({ hosts: labels })}
  {/if}
</p>
