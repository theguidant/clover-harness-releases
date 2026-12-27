<script lang="ts">
  import IdLinks from "../id-links.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { OpenQuestion } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";
  import QuestionAnswer from "./question-answer.svelte";

  let { question }: { question: OpenQuestion } = $props();
  const { open } = useProject();
</script>

<Row edge="wait">
  <Kind kind={m.now_question()} />
  <RowTitle onopen={() => open({ kind: "decision", id: question.id })}>{question.question}</RowTitle>
  <RowNote class="mb-2"><IdLinks text={question.context} /></RowNote>
  <QuestionAnswer {question} />
</Row>
