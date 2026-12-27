<script lang="ts">
  import type { Monitored } from "../../harness/types.js";
  import { stepOf } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import Doing from "./doing.svelte";
  import Share from "./share.svelte";

  /** How far open work is, in a row: its bar, and the step it is at or else what its agent does right now. */
  let { work }: { work: Monitored } = $props();
  const step = $derived(stepOf(work));
</script>

<div class="mt-1.5 flex max-w-xl flex-col gap-1">
  <Share {work} />
  {#if step === null}<Doing {work} />{:else}<p class="text-sm text-muted-foreground">{m.now_step(step)}</p>{/if}
</div>
