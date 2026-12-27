<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import type { Snippet } from "svelte";
  import { Button } from "../ui/button/index.js";
  import { cn } from "../../utils.js";

  /** A count that unfolds what it counts. */
  let { label, children }: { label: string; children: Snippet } = $props();
  let open = $state(false);
</script>

<div class="flex flex-col gap-2">
  <Button variant="ghost" size="sm" class="-ml-2 self-start text-muted-foreground" aria-expanded={open} onclick={() => (open = !open)}>
    <ChevronRight class={cn("transition-transform", open && "rotate-90")} />
    {label}
  </Button>
  {#if open}{@render children()}{/if}
</div>
