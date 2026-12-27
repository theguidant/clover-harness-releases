<script lang="ts">
  import type { Snippet } from "svelte";

  /** A part of a page: its heading, what can be done with it, and its content. */
  let { title, actions, children }: { title: string; actions?: Snippet; children: Snippet } = $props();
</script>

<section class="flex min-w-0 flex-col gap-3">
  <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
    <h2 class="text-lg font-semibold">{title}</h2>
    {@render actions?.()}
  </div>
  {@render children()}
</section>
