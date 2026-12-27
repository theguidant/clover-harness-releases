<script lang="ts">
  import type { Snippet } from "svelte";

  /** The heading of a page. */
  let { children }: { children: Snippet } = $props();
</script>

<h1 class="font-heading text-3xl font-medium tracking-tight md:text-4xl">{@render children()}</h1>
