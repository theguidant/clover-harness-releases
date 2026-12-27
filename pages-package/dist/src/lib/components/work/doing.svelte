<script lang="ts">
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import type { Monitored } from "../../harness/types.js";
  import { ago, clock } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";

  /** The call a chat or a sub-agent at work waits on right now, such as a test run, and since when. */
  let { work }: { work: Monitored } = $props();
  const dashboard = useDashboard();
</script>

{#if work.doing !== null}
  <p class="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
    <span title={work.doing.what} class="min-w-0 truncate">{m.monitor_doing({ what: work.doing.what })}</span>
    <span title={clock(work.doing.since)} class="ml-auto shrink-0">{m.monitor_started({ ago: ago(work.doing.since, dashboard.now) })}</span>
  </p>
{/if}
