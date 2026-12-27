<script lang="ts">
  import { Button } from "../ui/button/index.js";
  import type { WorkCard } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import HeldRow from "./held-row.svelte";

  /** How much ended work shows before the rest is asked for. */
  const ENDED_SHOWN = 3;

  /** Work inside a step or a piece of work, on a line that ties it to what holds it. Ended work past the first few is behind a button. */
  let { cards }: { cards: readonly WorkCard[] } = $props();
  let all = $state(false);
  const open = $derived(cards.filter(({ work }) => work.ended === null).length);
  const shown = $derived(all ? cards : cards.slice(0, open + ENDED_SHOWN));
</script>

{#if cards.length > 0}
  <div class="ml-2 flex flex-col gap-1.5 border-l pl-3">
    <ul class="flex flex-col gap-1.5">
      {#each shown as card (card.work.id)}<HeldRow {card} />{/each}
    </ul>
    {#if shown.length < cards.length}
      <Button variant="ghost" size="xs" class="-ml-2 self-start text-muted-foreground" onclick={() => (all = true)}>{m.work_show_all({ count: cards.length })}</Button>
    {/if}
  </div>
{/if}
