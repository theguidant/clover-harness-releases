<script lang="ts">
  import { cn } from "../../utils.js";

  /** The word of a task's status, in its colour. */
  let { status }: { status: string } = $props();
</script>

<span class={cn("shrink-0 text-xs font-medium", status === "Done" ? "text-sig-done" : status === "In Progress" ? "text-sig-run" : "text-muted-foreground")}>{status}</span>
