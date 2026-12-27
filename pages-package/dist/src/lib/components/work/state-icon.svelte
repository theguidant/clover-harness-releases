<script lang="ts">
  import type { Monitored } from "../../harness/types.js";
  import { isUp } from "../../rules/monitor.js";
  import { STATES } from "../../rules/monitor-states.js";

  /** The sign of a state. A command that is up, such as a server, has a steady light: it is on, and nothing in it is on its way to an end. */
  let { work }: { work: Monitored } = $props();
  const Icon = $derived(STATES[work.state].icon);
</script>

{#if isUp(work)}
  <span aria-hidden="true" class="m-0.5 size-2.5 shrink-0 rounded-full bg-sig-run ring-3 ring-sig-run/25"></span>
{:else}
  <Icon aria-hidden="true" class="size-4 shrink-0" />
{/if}
