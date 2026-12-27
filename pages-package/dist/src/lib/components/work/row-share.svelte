<script lang="ts">
  import { m } from "../../../paraglide/messages.js";
  import ShareBar, { type ShownState } from "./share-bar.svelte";

  /** The bar and the percentage at the end of a row. The space stays when there is nothing to show, so the rows line up. */
  let { state, percent, label }: { state: ShownState; percent: number | null; label: string } = $props();
</script>

<ShareBar {state} {percent} {label} class="mt-1.5 h-1.5 w-14 shrink-0" />
<span class="tabular w-9 shrink-0 text-right font-mono text-xs leading-5 text-muted-foreground">{percent === null ? "" : m.checks_percent({ percent })}</span>
