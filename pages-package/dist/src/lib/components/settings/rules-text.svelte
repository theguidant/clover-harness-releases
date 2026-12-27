<script lang="ts">
  /** The rules text, with its headings set as headings. */
  let { text }: { text: string } = $props();
</script>

<div class="flex flex-col gap-1 text-sm leading-relaxed">
  {#each text.split("\n") as line, index (index)}
    {#if line.startsWith("## ")}
      <h3 class="mt-2 font-heading text-xl">{line.slice(3)}</h3>
    {:else if line.startsWith("### ")}
      <h4 class="mt-4 text-sm font-semibold">{line.slice(4)}</h4>
    {:else if line.trim().startsWith("- Not:")}
      <p class="pl-6 text-xs text-muted-foreground">{line.trim().slice(2)}</p>
    {:else if line.trim() !== ""}
      <p>{line}</p>
    {/if}
  {/each}
</div>
