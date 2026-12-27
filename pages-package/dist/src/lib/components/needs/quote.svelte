<script lang="ts">
  /** The words of something else that a row rests on, such as what a check answered. */
  let { title, text }: { title: string; text: string } = $props();
</script>

{#if text !== ""}
  <div class="mt-2 border-l-2 pl-3 text-xs whitespace-pre-line text-muted-foreground">
    <p class="font-medium">{title}</p>
    {text}
  </div>
{/if}
