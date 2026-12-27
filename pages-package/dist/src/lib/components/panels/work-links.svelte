<script lang="ts">
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { WorkCard } from "../../rules/monitor.js";
  import { STATES } from "../../rules/monitor-states.js";
  import { cn } from "../../utils.js";

  /** Pieces of work in a list that scrolls, each opening its own panel. */
  let { cards }: { cards: readonly WorkCard[] } = $props();
  const { open } = useProject();
</script>

<ul class="max-h-72 divide-y overflow-auto rounded-md border bg-card text-sm">
  {#each cards as { work } (work.id)}
    {const { word, icon: Icon, tone } = $derived(STATES[work.state])}
    <li class={cn(work.dismissed && "opacity-60")}>
      <button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-muted" onclick={() => open({ kind: "work", id: work.id })}>
        <Icon role="img" aria-label={word()} class={cn("size-4 shrink-0", tone)} />
        <span class="truncate">{work.title}</span>
      </button>
    </li>
  {/each}
</ul>
