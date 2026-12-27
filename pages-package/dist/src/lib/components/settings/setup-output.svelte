<script lang="ts">
  import Printed from "../panels/printed.svelte";
  import { m } from "../../../paraglide/messages.js";

  /** What the last run of setup did, under what ran it. */
  let { output }: { output: string } = $props();
</script>

<div class="flex flex-col gap-1 border-t pt-3">
  <p class="text-xs font-medium text-muted-foreground">{m.panel_setup_output()}</p>
  <Printed text={output} />
</div>
