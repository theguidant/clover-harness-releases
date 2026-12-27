<script lang="ts">
  /** A number in a panel. With `onopen`, selecting it opens what it counts. */
  let { label, value, onopen }: { label: string; value: string; onopen?: (() => void) | undefined } = $props();
</script>

{#snippet body()}
  <div class="tabular font-mono text-sm">{value}</div>
  <div class="text-xs text-muted-foreground">{label}</div>
{/snippet}

{#if onopen === undefined}
  <div class="rounded-md border bg-card px-2 py-2">{@render body()}</div>
{:else}
  <button type="button" onclick={onopen} class="rounded-md border bg-card px-2 py-2 hover:border-primary hover:text-primary">{@render body()}</button>
{/if}
