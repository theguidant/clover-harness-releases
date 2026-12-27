<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import MarkdownText from "../markdown-text.svelte";
  import Sep from "../sep.svelte";
  import { Button } from "../ui/button/index.js";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import type { Task } from "../../harness/types.js";
  import { ago, byNumber, clock, sessionWithId, signed } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";
  import Block from "./block.svelte";
  import PanelFrame from "./panel-frame.svelte";
  import StatusWord from "./status-word.svelte";
  import TaskLinks from "./task-links.svelte";
  import TaskQuestions from "./task-questions.svelte";

  /** A task in full, with its subtasks, its commits, and the chat that took it last. */
  let { task }: { task: Task } = $props();
  const dashboard = useDashboard();
  const scope = useProject();
  const { parent } = $derived(task);
  const children = $derived(scope.project.data.tasks.filter((other) => other.parent === task.id).toSorted(byNumber));
  const needed = $derived(scope.project.data.tasks.filter(({ id }) => task.dependencies.includes(id)).toSorted(byNumber));
  const neededBy = $derived(scope.project.data.tasks.filter(({ dependencies }) => dependencies.includes(task.id)).toSorted(byNumber));
  const commits = $derived(scope.project.data.commits.filter((commit) => commit.task === task.id));
  const chat = $derived(sessionWithId(scope.project.sessions, task.claims.at(-1)?.session));
</script>

<PanelFrame title={task.title}>
  {#snippet above()}
    <StatusWord status={task.status} />
    <span>{task.id}</span>
    <span>{scope.project.name}</span>
  {/snippet}
  {#snippet about()}
    <span class="flex flex-wrap gap-x-1">
      {task.created === null ? m.panel_task_created_unknown() : m.panel_task_created({ date: clock(task.created) })}
      {#if task.updated !== null}<Sep /> {m.common_updated({ ago: ago(task.updated, dashboard.now) })}{/if}
    </span>
  {/snippet}
  {#snippet actions()}
    {#if chat !== undefined}
      <Button size="xs" variant="outline" class="max-w-72 min-w-0 shrink" onclick={() => scope.open({ kind: "chat", id: chat.id })}>
        <span class="truncate">{m.panel_worked_on_in({ name: chat.name })}</span>
      </Button>
    {/if}
    {#if parent !== null}
      <Button size="xs" variant="outline" onclick={() => scope.open({ kind: "task", id: parent })}>{m.panel_part_of({ id: parent })}</Button>
    {/if}
  {/snippet}
  {#if task.questions.length > 0}<Block title={m.panel_questions()}><TaskQuestions {task} /></Block>{/if}
  {#if task.description !== ""}<Block title={m.panel_description()}><MarkdownText text={task.description} /></Block>{/if}
  {#if task.plan !== ""}<Block title={m.panel_plan()}><MarkdownText text={task.plan} /></Block>{/if}
  {#if task.criteria.length > 0}
    <Block title={m.panel_acceptance_criteria()}>
      <ul class="flex flex-col gap-1 text-sm">
        {#each task.criteria as { text, checked }, index (index)}
          <li class="flex gap-2">
            {#if checked}<Check class="mt-0.5 size-4 shrink-0 text-sig-run" />{:else}<span class="mt-1 size-3 shrink-0 rounded-sm border"></span>{/if}
            {text}
          </li>
        {/each}
      </ul>
    </Block>
  {/if}
  {#if needed.length > 0}<Block title={m.panel_depends_on()}><TaskLinks tasks={needed} /></Block>{/if}
  {#if neededBy.length > 0}<Block title={m.panel_needed_by()}><TaskLinks tasks={neededBy} /></Block>{/if}
  {#if children.length > 0}<Block title={m.panel_subtasks()}><TaskLinks tasks={children} /></Block>{/if}
  {#if commits.length > 0}
    <Block title={m.trace_lane_commits()}>
      <ul class="flex flex-col gap-1 text-sm">
        {#each commits as { hash, subject } (hash)}
          <li class="flex gap-2">
            <span class="font-mono text-xs text-muted-foreground">{hash}</span>
            <span class="min-w-0 truncate">{subject}</span>
          </li>
        {/each}
      </ul>
    </Block>
  {/if}
  {#if task.comments.length > 0}
    <Block title={m.panel_comments()}>
      <ol class="flex flex-col gap-3">
        {#each task.comments as { text, ...by }, index (index)}
          <li class="rounded-md border bg-card p-3">
            {const head = $derived(signed(by))}
            {#if head !== ""}<div class="mb-1 text-xs text-muted-foreground">{head}</div>{/if}
            <MarkdownText {text} />
          </li>
        {/each}
      </ol>
    </Block>
  {/if}
  {#if task.finalSummary !== ""}
    <Block title={m.panel_summary()}><div class="rounded-md border bg-card p-3"><MarkdownText text={task.finalSummary} /></div></Block>
  {/if}
</PanelFrame>
