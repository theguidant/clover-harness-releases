<script lang="ts">
  import type { Snippet } from "svelte";
  import { cn } from "../../utils.js";

  const EDGE = { wait: "border-l-[3px] border-l-sig-wait", stop: "border-l-[3px] border-l-sig-stop" };

  /** One row: its content, and its buttons at the end. They move below the content on a phone. */
  let { edge, actions, children }: { edge?: keyof typeof EDGE; actions?: Snippet; children: Snippet } = $props();
</script>

<li class={cn("flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3", edge !== undefined && EDGE[edge])}>
  <div class="min-w-0 flex-1 basis-64">{@render children()}</div>
  {#if actions !== undefined}
    <div class="flex max-w-full flex-wrap items-center gap-1.5 empty:hidden">{@render actions()}</div>
  {/if}
</li>
