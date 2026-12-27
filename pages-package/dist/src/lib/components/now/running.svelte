<script lang="ts">
  import EmptyNote from "../rows/empty-note.svelte";
  import Fold from "../rows/fold.svelte";
  import PageSection from "../rows/page-section.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { groupsOf } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import Finished from "./finished.svelte";
  import WorkRows from "./work-rows.svelte";

  /** The work under way, with quiet chats, what stays up and what is over each behind its count. */
  const dashboard = useDashboard();
  const { running, quiet, up, finished } = $derived(groupsOf(dashboard.projects.flatMap(({ cards }) => cards)));
</script>

<PageSection title={m.monitor_state_running()}>
  {#if running.length === 0}<EmptyNote>{m.monitor_none_open()}</EmptyNote>{:else}<WorkRows cards={running} />{/if}
  <div class="flex flex-col gap-1">
    {#if quiet.length > 0}
      <Fold label={quiet.length === 1 ? m.now_quiet_one() : m.now_quiet_many({ count: quiet.length })}><WorkRows cards={quiet} /></Fold>
    {/if}
    {#if up.length > 0}
      <Fold label={up.length === 1 ? m.now_up_one() : m.now_up_many({ count: up.length })}><WorkRows cards={up} /></Fold>
    {/if}
    <Finished left={finished} />
  </div>
</PageSection>
