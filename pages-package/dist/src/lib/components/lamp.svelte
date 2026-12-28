<script lang="ts">
  import type { Signal } from "../harness/types.js";
  import { cn } from "../utils.js";

  const LAMP: Record<Signal, string> = {
    working: "bg-sig-run harness-lamp-lit",
    waiting: "bg-sig-wait",
    blocked: "bg-sig-stop",
    idle: "bg-sig-idle",
    ended: "bg-transparent ring-1 ring-sig-idle",
  };

  /** A signal lamp: the state of an agent, by colour, the way a railway signal shows it. */
  let { signal }: { signal: Signal } = $props();
</script>

<span aria-hidden="true" class={cn("inline-block size-2.5 shrink-0 rounded-full", LAMP[signal])}></span>
