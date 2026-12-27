<script lang="ts">
  import EmptyNote from "../rows/empty-note.svelte";
  import PageSection from "../rows/page-section.svelte";
  import PageTitle from "../rows/page-title.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import ScopedRows from "../rows/scoped-rows.svelte";
  import ShortList from "../rows/short-list.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { ago, ms } from "../../rules/derive.js";
  import { COLUMNS, ownTasks } from "../../rules/task-board.js";
  import { cn } from "../../utils.js";
  import { m } from "../../../paraglide/messages.js";
  import TaskColumn from "./task-column.svelte";

  /** How many decisions show before the rest is asked for. */
  const SHORT = 5;

  /** Where the work stands: what is to do, what is under way, what is done, and what was decided. */
  const dashboard = useDashboard();
  const tasks = $derived(dashboard.projects.flatMap((project) => ownTasks(project).map((task) => ({ project, task }))));
  const dateOf = ({ date }: { date: string | null }): number => (date === null ? 0 : ms(date));
  const decisions = $derived(
    dashboard.projects.flatMap((project) => project.data.decisions.toReversed().map((decision) => ({ project, decision }))).toSorted((a, b) => dateOf(b.decision) - dateOf(a.decision)),
  );
  const whenLine = (name: string | null, date: string | null): string => [name, date === null ? m.work_undated() : ago(date, dashboard.now)].filter((part) => part !== null).join(", ");
</script>

<div class="flex flex-col gap-8">
  <PageTitle>{m.page_tasks()}</PageTitle>
  <div class="grid gap-6 lg:grid-cols-3">
    {#each COLUMNS as { status, title, order } (status)}
      <TaskColumn title={title()} tasks={tasks.filter(({ task }) => task.status === status).toSorted((a, b) => order(a.task, b.task))} />
    {/each}
  </div>
  <PageSection title={m.tasks_latest_decisions()}>
    {#if decisions.length === 0}
      <EmptyNote>{m.tasks_no_decisions()}</EmptyNote>
    {:else}
      <ShortList items={decisions} short={SHORT}>
        {#snippet children(few)}
          <ScopedRows items={few} id={({ decision }) => decision.id}>
            {#snippet children({ project, decision })}
              <Row>
                {#snippet actions()}<RowNote>{whenLine(dashboard.placeOf(project), decision.date)}</RowNote>{/snippet}
                <span class={cn(decision.status === "superseded" && "text-muted-foreground line-through")}>
                  <RowTitle onopen={() => dashboard.inspect(project, { kind: "decision", id: decision.id })}>{decision.title}</RowTitle>
                </span>
              </Row>
            {/snippet}
          </ScopedRows>
        {/snippet}
      </ShortList>
    {/if}
  </PageSection>
</div>
