<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import Sep from "../sep.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import type { LogEvent } from "../../harness/types.js";
  import { ago, clock } from "../../rules/derive.js";
  import { momentWord, RUN_RESULTS } from "../../rules/words.js";
  import { cn } from "../../utils.js";
  import CheckRunDetail from "./check-run-detail.svelte";

  /** A check run in a list: what came of it, opened into the message it happened in and the check's message to the agent. */
  let { run, label }: { run: LogEvent; label: string } = $props();
  const dashboard = useDashboard();
  let opened = $state(false);
  const result = $derived(RUN_RESULTS[run.result]);
</script>

<li class="flex flex-col py-1.5 text-sm">
  <button type="button" aria-expanded={opened} onclick={() => (opened = !opened)} class="grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-2 rounded-sm text-left hover:bg-muted/60">
    <ChevronRight class={cn("size-3.5 text-muted-foreground transition-transform", opened && "rotate-90")} />
    <span aria-hidden="true" class={cn("size-2 rounded-full", result.dot)}></span>
    <span class="min-w-0 truncate">
      <span style:color={result.color}>{result.word}</span><Sep /><span class="font-medium">{label}</span><Sep /><span class="text-muted-foreground">{run.said?.split("\n")[0] ?? momentWord(run.moment)}</span>
    </span>
    <time class="tabular font-mono text-xs text-muted-foreground" title={clock(run.time)}>{ago(run.time, dashboard.now)}</time>
  </button>
  {#if opened}<div class="mt-2 rounded-md bg-muted/40 p-3"><CheckRunDetail {run} /></div>{/if}
</li>
