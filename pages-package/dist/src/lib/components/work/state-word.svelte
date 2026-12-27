<script lang="ts">
  import type { WorkCard } from "../../rules/monitor.js";
  import { STATES } from "../../rules/monitor-states.js";
  import { cn } from "../../utils.js";
  import StateIcon from "./state-icon.svelte";
  import WorkStateMenu from "./work-state-menu.svelte";

  /** The state of a piece of work, as its sign and its word. Named work can be marked from it. */
  let { card }: { card: WorkCard } = $props();
  const { word, tone } = $derived(STATES[card.work.state]);
</script>

<WorkStateMenu {card}>
  <span class={cn("inline-flex shrink-0 items-center gap-1.5 text-sm font-medium", tone)}><StateIcon work={card.work} /> {word()}</span>
</WorkStateMenu>
