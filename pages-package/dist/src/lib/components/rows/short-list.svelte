<script lang="ts" generics="T">
  import type { Snippet } from "svelte";
  import { Button } from "../ui/button/index.js";
  import { m } from "../../../paraglide/messages.js";

  /** A list that shows its first items, and the rest when asked. */
  let { items, short, children }: { items: readonly T[]; short: number; children: Snippet<[readonly T[]]> } = $props();
  let all = $state(false);
</script>

{@render children(all ? items : items.slice(0, short))}
{#if !all && items.length > short}
  <Button variant="ghost" size="sm" class="-ml-2 self-start text-muted-foreground" onclick={() => (all = true)}>{m.work_show_all({ count: items.length })}</Button>
{/if}
