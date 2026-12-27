<script lang="ts">
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import EyeOff from "@lucide/svelte/icons/eye-off";
  import type { Snippet } from "svelte";
  import { DropdownMenuItem, DropdownMenuSeparator } from "../ui/dropdown-menu/index.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { WORK_MARKS } from "../../harness/marking.svelte.js";
  import { canDismiss, canMark, type WorkCard } from "../../rules/monitor.js";
  import { STATES } from "../../rules/monitor-states.js";
  import { m } from "../../../paraglide/messages.js";
  import MarkItem from "./mark-item.svelte";
  import StateMenu from "./state-menu.svelte";

  /** The state of a piece of work as a button that changes it: done, failed or cancelled, or off the monitor. The state alone when it can't be changed. */
  let { card, plain = false, children }: { card: WorkCard; plain?: boolean; children: Snippet } = $props();
  const { marking } = useDashboard();
  const { work } = $derived(card);
</script>

{#if canMark(card)}
  <StateMenu title={work.title} state={STATES[work.state].word()} align="end">
    {@render children()}
    {#if !plain}<ChevronDown aria-hidden="true" class="size-3.5 text-muted-foreground" />{/if}
    {#snippet items()}
      {#each WORK_MARKS.filter((as) => as !== work.state) as as (as)}
        <MarkItem {as} onmark={() => marking.markWork(card, as)} />
      {/each}
      {#if canDismiss(card)}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => marking.dismiss([card])}><EyeOff aria-hidden="true" /> {m.monitor_dismiss()}</DropdownMenuItem>
      {/if}
    {/snippet}
  </StateMenu>
{:else}
  {@render children()}
{/if}
