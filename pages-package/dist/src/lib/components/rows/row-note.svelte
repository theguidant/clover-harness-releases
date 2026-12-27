<script lang="ts">
  import type { Snippet } from "svelte";
  import { cn } from "../../utils.js";

  /** Small words under or beside the name in a row. */
  let { class: className, children }: { class?: string; children: Snippet } = $props();
</script>

<div class={cn("text-sm text-muted-foreground", className)}>{@render children()}</div>
