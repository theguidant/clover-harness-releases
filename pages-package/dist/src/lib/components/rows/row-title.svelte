<script lang="ts">
  import type { Snippet } from "svelte";

  /** The name of what a row is about, which opens it. */
  let { onopen, children }: { onopen: () => void; children: Snippet } = $props();
</script>

<button type="button" class="max-w-full text-left font-medium [overflow-wrap:anywhere] underline-offset-4 hover:underline" onclick={onopen}>{@render children()}</button>
