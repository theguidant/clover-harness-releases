<script lang="ts">
  import type { Snippet } from "svelte";

  /** Said in place of an empty list. */
  let { children }: { children: Snippet } = $props();
</script>

<p class="rounded-lg border border-dashed px-4 py-6 text-sm text-muted-foreground">{@render children()}</p>
