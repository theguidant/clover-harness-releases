<script lang="ts">
  import Fold from "../rows/fold.svelte";
  import PageSection from "../rows/page-section.svelte";
  import Rows from "../rows/rows.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import { m } from "../../../paraglide/messages.js";
  import LogsRow from "./logs-row.svelte";
  import RulesText from "./rules-text.svelte";

  /** What agents read and what they learned, and the logs of the project's applications. */
  const scope = useProject();
  const { rules, corrections } = $derived(scope.project.data);
</script>

<PageSection title={m.settings_records()}>
  <Rows><LogsRow /></Rows>
  <div class="flex flex-col gap-1">
    {#if rules !== null}
      <Fold label={m.settings_agent_rules()}><div class="max-h-[32rem] overflow-y-auto rounded-lg border bg-card p-4"><RulesText text={rules} /></div></Fold>
    {/if}
    {#if corrections.length > 0}
      <Fold label={m.settings_corrections({ count: corrections.length })}>
        <ol class="flex max-h-96 flex-col divide-y overflow-y-auto rounded-lg border bg-card">
          {#each corrections.toReversed() as { date, text }, index (corrections.length - index)}
            <li class="px-4 py-3 text-sm">
              <span class="text-xs text-muted-foreground">{date}</span>
              <p>{text}</p>
            </li>
          {/each}
        </ol>
      </Fold>
    {/if}
  </div>
</PageSection>
