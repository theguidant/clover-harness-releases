<script lang="ts">
  import Lamp from "./lamp.svelte";
  import type { Signal } from "../harness/types.js";
  import { SIGNAL_WORDS } from "../rules/derive.js";
  import { cn } from "../utils.js";

  const SOFT: Record<Signal, string> = {
    working: "bg-sig-run-soft text-foreground",
    waiting: "bg-sig-wait-soft text-foreground",
    blocked: "bg-sig-stop-soft text-foreground",
    idle: "bg-sig-idle-soft text-muted-foreground",
    ended: "bg-transparent text-muted-foreground",
  };

  /** The lamp with the state's word, for places where colour alone is not enough. */
  let { signal }: { signal: Signal } = $props();
</script>

<span class={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium", SOFT[signal])}>
  <Lamp {signal} />
  {SIGNAL_WORDS[signal]}
</span>
