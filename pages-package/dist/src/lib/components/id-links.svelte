<script lang="ts">
  import { useProject } from "../harness/dashboard.svelte.js";
  import { partsWithIds } from "../rules/ids.js";

  /** Text with each task, decision and document id in it shown as a link that opens it in the side panel. */
  let { text }: { text: string } = $props();
  const scope = useProject();
</script>

{#each partsWithIds(text, scope.project.data) as { part, target }, index (index)}{#if target === undefined}{part}{:else}<button
      type="button"
      class="text-primary underline-offset-2 hover:underline"
      onclick={() => scope.open(target)}>{part}</button
    >{/if}{/each}
