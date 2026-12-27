<script lang="ts">
  import MarkdownText from "../markdown-text.svelte";
  import TaskQuestionAnswer from "../needs/task-question-answer.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { Task } from "../../harness/types.js";
  import { signed } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";

  /** The questions on a task with their answers. An open one is answered here. */
  let { task }: { task: Task } = $props();
  const scope = useProject();
  const open = $derived(scope.project.data.taskQuestions.filter((question) => question.task === task.id));
</script>

<ol class="flex flex-col gap-3">
  {#each task.questions as question (question.number)}
    {const waiting = $derived(open.find(({ number }) => number === question.number))}
    <li class="flex flex-col gap-2 rounded-md border bg-card p-3">
      <div>
        <div class="mb-1 text-xs text-muted-foreground">{signed(question, m.now_question())}</div>
        <MarkdownText text={question.text} />
      </div>
      {#each question.answers as answer, index (index)}
        <div class="border-l-2 pl-3">
          <div class="mb-1 text-xs text-muted-foreground">{signed(answer, m.panel_answer())}</div>
          <MarkdownText text={answer.text} />
        </div>
      {/each}
      {#if waiting !== undefined}
        <TaskQuestionAnswer id={waiting.id} />
      {/if}
    </li>
  {/each}
</ol>
