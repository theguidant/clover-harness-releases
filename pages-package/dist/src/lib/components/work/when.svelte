<script lang="ts">
  import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip/index.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import type { Monitored } from "../../harness/types.js";
  import { clock } from "../../rules/derive.js";
  import { sinceWord } from "../../rules/monitor.js";

  /** When it started or ended, how long it has been up, or how long it has given no sign of life. The exact time is in the tooltip. */
  let { work }: { work: Monitored } = $props();
  const dashboard = useDashboard();
  const { time, text } = $derived(sinceWord(work, dashboard.now));
</script>

<Tooltip>
  <TooltipTrigger>
    {#snippet child({ props })}<span {...props} class="shrink-0 text-xs text-muted-foreground">{text}</span>{/snippet}
  </TooltipTrigger>
  <TooltipContent>{clock(time)}</TooltipContent>
</Tooltip>
