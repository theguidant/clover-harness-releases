<script lang="ts">
  import type { LucideIcon } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import { clock, timeOfDay } from "../../rules/derive.js";

  /** One line of an agent's activity: its time, an icon for its kind, and what happened. */
  let { time, icon: Icon, children }: { time: string; icon: LucideIcon; children: Snippet } = $props();
</script>

<li class="grid grid-cols-[auto_1rem_minmax(0,1fr)] items-start gap-2 py-1.5 text-sm">
  <time class="tabular pt-0.5 font-mono text-xs whitespace-nowrap text-muted-foreground" title={clock(time)}>{timeOfDay(time)}</time>
  <Icon aria-hidden="true" class="mt-0.5 size-3.5 text-muted-foreground" />
  <div class="min-w-0">{@render children()}</div>
</li>
