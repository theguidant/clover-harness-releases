<script lang="ts">
  import type { Snippet } from "svelte";

  /** A list of rows in one box. */
  let { children }: { children: Snippet } = $props();
</script>

<ul class="flex flex-col divide-y overflow-hidden rounded-lg border bg-card">{@render children()}</ul>
