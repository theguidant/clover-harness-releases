<script lang="ts">
  import EyeOff from "@lucide/svelte/icons/eye-off";
  import Undo2 from "@lucide/svelte/icons/undo-2";
  import { DropdownMenuItem, DropdownMenuLabel } from "../ui/dropdown-menu/index.js";
  import MarkItem from "../work/mark-item.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { WORK_MARKS } from "../../harness/marking.svelte.js";
  import { canDismiss, canMark, type WorkCard } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";

  /** How the owner can mark a piece of work, or take it off the page, as items of a menu. */
  let { card }: { card: WorkCard } = $props();
  const { marking } = useDashboard();
</script>

{#if canMark(card)}
  <DropdownMenuLabel>{m.monitor_mark_as()}</DropdownMenuLabel>
  {#each WORK_MARKS.filter((as) => as !== card.work.state) as as (as)}
    <MarkItem {as} onmark={() => marking.markWork(card, as)} />
  {/each}
{/if}
{#if canDismiss(card)}
  <DropdownMenuItem disabled={marking.busy} onSelect={() => marking.dismiss([card])}><EyeOff /> {m.monitor_dismiss()}</DropdownMenuItem>
{/if}
{#if card.work.dismissed}
  <DropdownMenuItem disabled={marking.busy} onSelect={() => marking.restore([card])}><Undo2 /> {m.monitor_restore()}</DropdownMenuItem>
{/if}
