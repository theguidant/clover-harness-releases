<script lang="ts">
  import EmptyNote from "../rows/empty-note.svelte";
  import ListChoice from "../rows/list-choice.svelte";
  import PageSection from "../rows/page-section.svelte";
  import ScopedRows from "../rows/scoped-rows.svelte";
  import ShortList from "../rows/short-list.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { dayStart, since, summaryOf } from "../../rules/dated.js";
  import { m } from "../../../paraglide/messages.js";
  import DoneRow from "./done-row.svelte";

  /** How many rows show before the rest is asked for. */
  const SHORT = 5;

  /** What was finished today: the tasks, or the commits. */
  const dashboard = useDashboard();
  let shown = $state<"tasks" | "commits">("tasks");
  const today = $derived(dayStart(dashboard.now));
  const tasks = $derived(since(dashboard.projects, today, ({ data }) => data.tasks.filter(({ status }) => status === "Done").map((item) => ({ at: item.updated, item }))));
  const commits = $derived(since(dashboard.projects, today, ({ data }) => data.commits.map((item) => ({ at: item.time, item }))));
  const choices = $derived([
    { key: "tasks" as const, label: tasks.length === 1 ? m.monitor_tasks_one() : m.monitor_tasks_many({ count: tasks.length }) },
    { key: "commits" as const, label: commits.length === 1 ? m.brief_commits_one() : m.brief_commits_many({ count: commits.length }) },
  ]);
</script>

<PageSection title={m.now_done_today()}>
  {#snippet actions()}<ListChoice bind:chosen={shown} {choices} />{/snippet}
  {#if shown === "tasks" && tasks.length === 0}
    <EmptyNote>{m.now_done_no_tasks()}</EmptyNote>
  {:else if shown === "tasks"}
    <ShortList items={tasks} short={SHORT}>
      {#snippet children(few)}
        <ScopedRows items={few} id={({ item }) => item.id}>
          {#snippet children({ item, at })}<DoneRow title={item.title} task={item.id} {at} summary={summaryOf(item)} />{/snippet}
        </ScopedRows>
      {/snippet}
    </ShortList>
  {:else if commits.length === 0}
    <EmptyNote>{m.now_done_no_commits()}</EmptyNote>
  {:else}
    <ShortList items={commits} short={SHORT}>
      {#snippet children(few)}
        <ScopedRows items={few} id={({ item }) => item.hash}>
          {#snippet children({ item, at })}<DoneRow title={item.subject} task={item.task} {at} />{/snippet}
        </ScopedRows>
      {/snippet}
    </ShortList>
  {/if}
</PageSection>
