<script lang="ts">
  import { cn } from "../../utils.js";

  /** Text of a program or a check as it is, in a box that scrolls. `atEnd` shows its end first, as a terminal does. */
  let { text, atEnd = false }: { text: string; atEnd?: boolean } = $props();
</script>

<div class={cn("max-h-64 overflow-auto rounded-md bg-muted", atEnd && "flex max-h-80 flex-col-reverse")}>
  <pre class="p-3 font-mono text-xs whitespace-pre-wrap [overflow-wrap:anywhere]">{text}</pre>
</div>
