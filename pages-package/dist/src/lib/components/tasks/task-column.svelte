<script lang="ts">
  import IdLinks from "../id-links.svelte";
  import EmptyNote from "../rows/empty-note.svelte";
  import PageSection from "../rows/page-section.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import ScopedRows from "../rows/scoped-rows.svelte";
  import ShortList from "../rows/short-list.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { factsOf, type PlacedTask } from "../../rules/task-board.js";
  import { m } from "../../../paraglide/messages.js";

  /** How many tasks show before the rest is asked for. */
  const SHORT = 6;

  let { title, tasks }: { title: string; tasks: readonly PlacedTask[] } = $props();
  const dashboard = useDashboard();
  const factsLine = (placed: PlacedTask): string => [dashboard.placeOf(placed.project), ...factsOf(placed, dashboard.now)].filter((fact) => fact !== null).join(", ");
</script>

<PageSection {title}>
  {#snippet actions()}<span class="tabular text-sm text-muted-foreground">{tasks.length}</span>{/snippet}
  {#if tasks.length === 0}
    <EmptyNote>{m.work_no_tasks()}</EmptyNote>
  {:else}
    <ShortList items={tasks} short={SHORT}>
      {#snippet children(few)}
        <ScopedRows items={few} id={({ task }) => task.id}>
          {#snippet children(placed)}
            {const facts = $derived(factsLine(placed))}
            <Row>
              <RowTitle onopen={() => dashboard.inspect(placed.project, { kind: "task", id: placed.task.id })}>{placed.task.title}</RowTitle>
              {#if facts !== ""}<RowNote><IdLinks text={facts} /></RowNote>{/if}
            </Row>
          {/snippet}
        </ScopedRows>
      {/snippet}
    </ShortList>
  {/if}
</PageSection>
