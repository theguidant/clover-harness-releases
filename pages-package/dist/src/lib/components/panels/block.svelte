<script lang="ts">
  import type { Snippet } from "svelte";

  /** A part of a panel, under its heading. */
  let { title, ref = $bindable(), children }: { title: string; ref?: HTMLElement | undefined; children: Snippet } = $props();
</script>

<section bind:this={ref} class="flex min-w-0 scroll-mt-4 flex-col gap-1.5">
  <h3 class="text-sm font-semibold">{title}</h3>
  {@render children()}
</section>
