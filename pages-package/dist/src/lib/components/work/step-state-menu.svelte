<script lang="ts">
  import type { Snippet } from "svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { STEP_MARKS } from "../../harness/marking.svelte.js";
  import { canMark, type WorkCard } from "../../rules/monitor.js";
  import { STATES, type WorkStep } from "../../rules/monitor-states.js";
  import MarkItem from "./mark-item.svelte";
  import StateMenu from "./state-menu.svelte";

  /** The state of a step as a button that changes it. The state alone once the work is over. */
  let { card, step, children }: { card: WorkCard; step: WorkStep; children: Snippet } = $props();
  const { marking } = useDashboard();
</script>

{#if canMark(card) && card.work.ended === null}
  <StateMenu title={step.title} state={STATES[step.state].word()} align="start" class="mt-0.5">
    {@render children()}
    {#snippet items()}
      {#each STEP_MARKS.filter((as) => as !== step.state) as as (as)}
        <MarkItem {as} onmark={() => marking.markStep(card, step, as)} />
      {/each}
    {/snippet}
  </StateMenu>
{:else}
  {@render children()}
{/if}
