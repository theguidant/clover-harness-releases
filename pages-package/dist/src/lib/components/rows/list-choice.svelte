<script lang="ts" generics="K extends string">
  import { Button } from "../ui/button/index.js";
  import { cn } from "../../utils.js";

  /** Words chosen from a short set, the way tabs are, for what one list shows. */
  let { chosen = $bindable(), choices }: { chosen: K; choices: readonly { key: K; label: string }[] } = $props();
</script>

<div class="flex items-center gap-1">
  {#each choices as { key, label } (key)}
    <Button size="xs" variant={key === chosen ? "secondary" : "ghost"} aria-pressed={key === chosen} class={cn(key !== chosen && "text-muted-foreground")} onclick={() => (chosen = key)}>{label}</Button>
  {/each}
</div>
