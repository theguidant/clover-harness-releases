<script lang="ts">
  import ScopedRows from "../rows/scoped-rows.svelte";
  import type { WorkCard } from "../../rules/monitor.js";
  import WorkRow from "./work-row.svelte";

  let { cards }: { cards: readonly WorkCard[] } = $props();
</script>

<ScopedRows items={cards} id={({ work }) => work.id}>
  {#snippet children(card)}<WorkRow {card} />{/snippet}
</ScopedRows>
