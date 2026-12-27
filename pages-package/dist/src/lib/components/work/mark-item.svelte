<script lang="ts">
  import { DropdownMenuItem } from "../ui/dropdown-menu/index.js";
  import type { STEP_MARKS } from "../../harness/marking.svelte.js";
  import { STATES } from "../../rules/monitor-states.js";

  /** One state to mark something as, with its sign and its word, as an item of a menu. */
  let { as, onmark }: { as: (typeof STEP_MARKS)[number]; onmark: () => void } = $props();
  const { word, icon: Icon, tone } = $derived(STATES[as]);
</script>

<DropdownMenuItem onSelect={onmark}><Icon aria-hidden="true" class={tone} /> {word()}</DropdownMenuItem>
