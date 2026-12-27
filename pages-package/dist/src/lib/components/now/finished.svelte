<script lang="ts">
  import Eye from "@lucide/svelte/icons/eye";
  import EyeOff from "@lucide/svelte/icons/eye-off";
  import Fold from "../rows/fold.svelte";
  import ShortList from "../rows/short-list.svelte";
  import { Button } from "../ui/button/index.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { canDismiss, groupsOf, type WorkCard } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import WorkRows from "./work-rows.svelte";

  /** How many rows show before the rest is asked for. */
  const SHORT = 5;

  /** Finished work, the newest first, with what was taken off the page behind a button. */
  let { left }: { left: readonly WorkCard[] } = $props();
  const dashboard = useDashboard();
  const { marking } = dashboard;
  let withDismissed = $state(false);
  const all = $derived(groupsOf(dashboard.projects.flatMap(({ everything }) => everything)).finished);
  const shown = $derived(withDismissed ? all : left);
  const ready = $derived(left.filter(canDismiss));
</script>

{#if all.length > 0}
  <Fold label={m.now_finished({ count: left.length })}>
    <div class="flex flex-wrap gap-2">
      {#if ready.length > 0}
        <Button size="xs" variant="outline" disabled={marking.busy} onclick={() => marking.dismiss(ready)}><EyeOff /> {m.monitor_dismiss_all()}</Button>
      {/if}
      {#if all.length > left.length}
        <Button size="xs" variant="ghost" onclick={() => (withDismissed = !withDismissed)}>
          {#if withDismissed}<EyeOff /> {m.monitor_hide_dismissed()}{:else}<Eye /> {m.monitor_show_dismissed({ count: all.length - left.length })}{/if}
        </Button>
      {/if}
    </div>
    {#if shown.length > 0}
      <ShortList items={shown} short={SHORT}>
        {#snippet children(few)}<WorkRows cards={few} />{/snippet}
      </ShortList>
    {/if}
  </Fold>
{/if}
