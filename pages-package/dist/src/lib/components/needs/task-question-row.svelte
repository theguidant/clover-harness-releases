<script lang="ts">
  import MarkdownText from "../markdown-text.svelte";
  import Row from "../rows/row.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { OpenTaskQuestion } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";
  import TaskQuestionAnswer from "./task-question-answer.svelte";

  /** A question on a task, under the name of the task, with the box that answers it. */
  let { question }: { question: OpenTaskQuestion } = $props();
  const { open } = useProject();
</script>

<Row edge="wait">
  <Kind kind={m.now_task_question({ task: question.task })} />
  <RowTitle onopen={() => open({ kind: "task", id: question.task })}>{question.title}</RowTitle>
  <MarkdownText text={question.question} class="mb-2 text-sm" />
  <TaskQuestionAnswer id={question.id} />
</Row>
