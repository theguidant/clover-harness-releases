<script lang="ts">
  import { useProject } from "../../harness/dashboard.svelte.js";
  import { hasShare, type WorkCard } from "../../rules/monitor.js";
  import { KINDS, STATES } from "../../rules/monitor-states.js";
  import { cn } from "../../utils.js";
  import RowShare from "./row-share.svelte";
  import StateIcon from "./state-icon.svelte";
  import Steps from "./steps.svelte";
  import WorkStateMenu from "./work-state-menu.svelte";

  /** One piece of work inside another: its state, how far it is, and its own steps and work, folded once it is over. */
  let { card }: { card: WorkCard } = $props();
  const { open } = useProject();
  const { work } = $derived(card);
  const { word, tone } = $derived(STATES[work.state]);
  const Kind = $derived(KINDS[work.kind].icon);
</script>

<li class="flex flex-col gap-1.5">
  <div class="flex items-start gap-2 text-sm">
    <WorkStateMenu {card} plain>
      <span role="img" aria-label={word()} class={cn("mt-0.5", tone)}><StateIcon {work} /></span>
    </WorkStateMenu>
    <Kind aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-muted-foreground" />
    <button
      type="button"
      title={work.title}
      class={cn("line-clamp-2 min-w-0 flex-1 text-left underline-offset-4 hover:underline", work.ended !== null && "text-muted-foreground")}
      onclick={() => open({ kind: "work", id: work.id })}
    >
      {work.title}
    </button>
    {#if hasShare(work)}<RowShare state={work.state} percent={work.percent} label={work.title} />{/if}
  </div>
  <div class="pl-6 empty:hidden"><Steps {card} /></div>
</li>
