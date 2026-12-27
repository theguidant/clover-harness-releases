<script lang="ts">
  import type { Snippet } from "svelte";

  /** Said in place of something that could not be read. */
  let { children }: { children: Snippet } = $props();
</script>

<p class="text-sm whitespace-pre-line text-sig-stop">{@render children()}</p>
