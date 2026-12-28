<script lang="ts" module>
  import type { Monitored } from "../../harness/types.js";

  export type ShownState = Monitored["state"] | Monitored["steps"][number]["state"];
</script>

<script lang="ts">
  import { Progress } from "../ui/progress/index.js";
  import { cn } from "../../utils.js";

  const FILL: Record<ShownState, string> = {
    running: "[&>[data-slot=progress-indicator]]:bg-sig-run",
    waiting: "[&>[data-slot=progress-indicator]]:bg-sig-wait",
    stalled: "[&>[data-slot=progress-indicator]]:bg-sig-stop",
    quiet: "[&>[data-slot=progress-indicator]]:bg-sig-idle",
    failed: "[&>[data-slot=progress-indicator]]:bg-sig-stop",
    done: "[&>[data-slot=progress-indicator]]:bg-sig-done",
    cancelled: "[&>[data-slot=progress-indicator]]:bg-sig-idle",
    pending: "",
  };

  /**
   * How much of something is done, in the colour of its state. Work that is going on with nothing to count shows a
   * moving bar, the usual sign for progress of an unknown length.
   */
  let { state, percent, label, class: className }: { state: ShownState; percent: number | null; label: string; class?: string } = $props();
  const value = $derived(percent ?? (state === "done" ? 100 : null));
</script>

<Progress {value} aria-label={label} class={cn("h-2", FILL[state], value === null && state === "running" && "harness-bar-unknown", className)} />
