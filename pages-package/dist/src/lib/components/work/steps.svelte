<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import { Button } from "../ui/button/index.js";
  import type { WorkCard } from "../../rules/monitor.js";
  import { cn } from "../../utils.js";
  import { m } from "../../../paraglide/messages.js";
  import HeldList from "./held-list.svelte";
  import StepRow from "./step-row.svelte";

  /** What a piece of work waits for, its note, its steps and the work inside it. The steps of finished work are behind their count. */
  let { card }: { card: WorkCard } = $props();
  let unfolded = $state(false);
  const { work, held } = $derived(card);
  const { steps, ended, waitsFor, note } = $derived(work);
  const folds = $derived(ended !== null && steps.length > 0);
  const beside = $derived(held.filter(({ work: { within } }) => !steps.some(({ number }) => number === within)));
</script>

{#if steps.length + held.length > 0 || waitsFor !== null || note !== null}
  <div class="flex flex-col gap-1.5">
    {#if waitsFor !== null}<p class="text-sig-wait">{m.monitor_waits_for({ what: waitsFor.what })}</p>{/if}
    {#if note !== null}<p class="text-muted-foreground">{note}</p>{/if}
    {#if folds}
      <Button variant="ghost" size="sm" class="-ml-2 self-start text-muted-foreground" aria-expanded={unfolded} onclick={() => (unfolded = !unfolded)}>
        <ChevronRight class={cn("transition-transform", unfolded && "rotate-90")} />
        {steps.length === 1 ? m.monitor_steps_one() : m.monitor_steps_many({ count: steps.length })}
      </Button>
    {/if}
    {#if !folds || unfolded}
      {#if steps.length > 0}
        <ol class="flex flex-col gap-1.5">
          {#each steps as step (step.number)}
            <StepRow {step} of={card} held={held.filter(({ work: { within } }) => within === step.number)} />
          {/each}
        </ol>
      {/if}
      <HeldList cards={beside} />
    {/if}
  </div>
{/if}
