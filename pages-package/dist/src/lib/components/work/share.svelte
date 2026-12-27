<script lang="ts">
  import type { Monitored } from "../../harness/types.js";
  import { countWord, hasShare, isUp, lasting } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import ShareBar from "./share-bar.svelte";

  /** How much is done: a bar with its percentage, what was counted, and the time left when it is known. For a command that is up, the last line it printed. */
  let { work }: { work: Monitored } = $props();
  const details = $derived([countWord(work.count), work.secondsLeft === null ? null : m.monitor_left({ duration: lasting(work.secondsLeft * 1000) })].filter((detail) => detail !== null));
</script>

{#if isUp(work)}
  {#if work.printed !== null}
    <p title={work.printed} class="truncate rounded-md bg-muted px-2 py-1.5 font-mono text-xs">{work.printed}</p>
  {/if}
{:else if hasShare(work)}
  <div class="flex flex-col gap-1">
    <div class="flex items-center gap-3">
      <ShareBar state={work.state} percent={work.percent} label={work.title} />
      <span class="tabular w-10 shrink-0 text-right font-mono text-xs">{work.percent === null ? "" : m.checks_percent({ percent: work.percent })}</span>
    </div>
    {#if details.length > 0}<span class="tabular text-xs text-muted-foreground">{details.join(", ")}</span>{/if}
  </div>
{/if}
