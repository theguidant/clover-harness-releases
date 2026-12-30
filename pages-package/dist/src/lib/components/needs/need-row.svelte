<script lang="ts">
  import type { Need } from "clover-harness/needs";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { Task } from "../../harness/types.js";
  import { sessionWithId } from "../../rules/derive.js";
  import BlockedRow from "./blocked-row.svelte";
  import CheckNeedRow from "./check-need-row.svelte";
  import ChecksChangeRow from "./checks-change-row.svelte";
  import QuestionRow from "./question-row.svelte";
  import ReportRow from "./report-row.svelte";
  import RuleRow from "./rule-row.svelte";
  import StuckRow from "./stuck-row.svelte";
  import TaskQuestionRow from "./task-question-row.svelte";
  import UserTaskRow from "./user-task-row.svelte";

  /** One thing that waits for the owner, answered or opened where it stands. */
  let { need }: { need: Need<Task> } = $props();
  const { project } = $derived(useProject());
</script>

{#if need.kind === "blocked"}
  {const session = $derived(sessionWithId(project.sessions, need.id))}
  {#if session !== undefined}<BlockedRow {session} />{/if}
{:else if need.kind === "work"}
  {const card = $derived(project.cards.find(({ work }) => work.id === need.id))}
  {#if card !== undefined}<StuckRow {card} />{/if}
{:else if need.kind === "check"}
  <CheckNeedRow check={need.check} />
{:else if need.kind === "question"}
  <QuestionRow question={need.question} />
{:else if need.kind === "task-question"}
  <TaskQuestionRow question={need.question} />
{:else if need.kind === "user-task"}
  <UserTaskRow task={need.task} />
{:else if need.kind === "rule"}
  <RuleRow proposal={need.proposal} />
{:else if need.kind === "report"}
  <ReportRow report={need.report} />
{:else}
  <ChecksChangeRow change={need.change} />
{/if}
