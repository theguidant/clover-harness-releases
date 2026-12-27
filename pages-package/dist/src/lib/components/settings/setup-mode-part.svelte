<script lang="ts">
  import Hammer from "@lucide/svelte/icons/hammer";
  import Printed from "../panels/printed.svelte";
  import type { SetupModeState } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";

  /** The setup mode of a project: since when it is on, and each thing that is left, which opens to its full text. */
  let { since, reason, left }: SetupModeState & { since: string } = $props();
</script>

<div class="flex flex-col gap-2 text-sm">
  <p class="flex flex-wrap items-center gap-2 font-medium text-sig-wait">
    <Hammer class="size-4" />
    {m.setup_mode_title()}
    <span class="text-xs font-normal text-muted-foreground">{m.setup_mode_since({ date: new Date(since).toLocaleDateString() })}</span>
  </p>
  <p class="text-muted-foreground">{left.length === 0 ? m.setup_mode_ready() : m.setup_mode_help()}</p>
  {#if reason !== undefined}<p class="text-muted-foreground">{m.setup_mode_reason({ reason })}</p>{/if}
  {#each left as { name, text } (name)}
    {const [first, ...rest] = $derived(text.split("\n"))}
    {#if rest.length === 0}
      <p>{first}</p>
    {:else}
      <details>
        <summary class="cursor-pointer">{first}</summary>
        <div class="mt-2"><Printed text={rest.join("\n")} /></div>
      </details>
    {/if}
  {/each}
</div>
