<script lang="ts">
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { Task } from "../../harness/types.js";
  import StatusWord from "./status-word.svelte";

  /** Tasks in a list, each opening its own panel. */
  let { tasks }: { tasks: readonly Task[] } = $props();
  const { open } = useProject();
</script>

<ul class="flex flex-col divide-y rounded-md border bg-card">
  {#each tasks as { id, title, status } (id)}
    <li>
      <button type="button" class="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-muted" onclick={() => open({ kind: "task", id })}>
        <span class="min-w-0 flex-1">{title}</span>
        <StatusWord {status} />
      </button>
    </li>
  {/each}
</ul>
