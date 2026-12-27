<script lang="ts">
  import type { CheckStatus } from "../harness/types.js";
  import { CHECK_STATUS } from "../rules/derive.js";
  import { cn } from "../utils.js";

  const TONE_DOT = { run: "bg-sig-run", idle: "bg-sig-idle", stop: "bg-sig-stop" } as const;

  /** How a check stands, as its light and its word. */
  let { status }: { status: CheckStatus } = $props();
  const { word, tone } = $derived(CHECK_STATUS[status]);
</script>

<span class="inline-flex items-center gap-1.5 text-sm"><span aria-hidden="true" class={cn("size-2 shrink-0 rounded-full", TONE_DOT[tone])}></span> {word}</span>
