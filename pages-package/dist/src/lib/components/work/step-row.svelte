<script lang="ts">
  import { countWord, type WorkCard } from "../../rules/monitor.js";
  import { STATES, type WorkStep } from "../../rules/monitor-states.js";
  import { cn } from "../../utils.js";
  import HeldList from "./held-list.svelte";
  import RowShare from "./row-share.svelte";
  import StepStateMenu from "./step-state-menu.svelte";

  /** One step and the work that belongs to it. The step that is on stands as the work does: while the work waits or stalled, nothing in it moves. */
  let { step, of, held }: { step: WorkStep; of: WorkCard; held: readonly WorkCard[] } = $props();
  const shownState = $derived(step.state === "running" ? of.work.state : step.state);
  const { word, icon: Icon, tone } = $derived(STATES[shownState]);
  const counted = $derived(countWord(step.count));
  const deep = $derived(step.number.split(".").length - 1);
</script>

<li class="flex flex-col gap-1.5" style:padding-inline-start="{deep * 1.25}rem">
  <div class="flex items-start gap-2 text-sm">
    <StepStateMenu card={of} {step}>
      <Icon role="img" aria-label={word()} class={cn("size-4 shrink-0", of.work.ended !== null && "mt-0.5", tone)} />
    </StepStateMenu>
    <span class="tabular font-mono text-xs leading-5 text-muted-foreground">{step.number}</span>
    <span class={cn("min-w-0 flex-1", shownState === "pending" && "text-muted-foreground", step.state === "running" && "font-medium")}>
      {step.title}
      {#if counted !== null}<span class="tabular ml-2 text-xs font-normal text-muted-foreground">{counted}</span>{/if}
    </span>
    <RowShare state={shownState} percent={step.percent} label={step.title} />
  </div>
  <HeldList cards={held} />
</li>
