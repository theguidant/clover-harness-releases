<script lang="ts">
  import type { Snippet } from "svelte";
  import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from "../ui/dropdown-menu/index.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { cn } from "../../utils.js";
  import { m } from "../../../paraglide/messages.js";

  /** The state of something as a button that opens what it can be marked as. */
  let { title, state, align, class: className, items, children }: { title: string; state: string; align: "start" | "end"; class?: string; items: Snippet; children: Snippet } = $props();
  const { marking } = useDashboard();
</script>

<DropdownMenu>
  <DropdownMenuTrigger
    disabled={marking.busy}
    title={m.monitor_change_status()}
    aria-label={m.monitor_change_status_of({ title, state })}
    class={cn("inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-sm outline-offset-2 hover:bg-muted disabled:cursor-default disabled:opacity-60", className)}
  >
    {@render children()}
  </DropdownMenuTrigger>
  <DropdownMenuContent {align} class="w-40">
    <DropdownMenuLabel>{m.monitor_mark_as()}</DropdownMenuLabel>
    {@render items()}
  </DropdownMenuContent>
</DropdownMenu>
