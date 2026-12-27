<script lang="ts">
  import Share from "../work/share.svelte";
  import StateWord from "../work/state-word.svelte";
  import Steps from "../work/steps.svelte";
  import When from "../work/when.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { WorkCard } from "../../rules/monitor.js";

  /** One piece of a chat's open work: how it stands, how far it is, and every step with the work inside it. */
  let { card }: { card: WorkCard } = $props();
  const { open } = useProject();
</script>

<section class="flex flex-col gap-2 rounded-lg border bg-card p-3 text-sm">
  <div class="flex items-start gap-3">
    <div class="min-w-0 flex-1"><RowTitle onopen={() => open({ kind: "work", id: card.work.id })}>{card.work.title}</RowTitle></div>
    <StateWord {card} />
  </div>
  <Share work={card.work} />
  <Steps {card} />
  <When work={card.work} />
</section>
