<script lang="ts">
  import { Button } from "../ui/button/index.js";
  import { Input } from "../ui/input/index.js";
  import { Answering } from "../../harness/answering.svelte.js";
  import { m } from "../../../paraglide/messages.js";

  /** Answers a question on a task in the owner's own words (decision-179). */
  let { id }: { id: string } = $props();
  const answering = new Answering();
  let answer = $state("");
  const words = $derived(answer.trim());

  function send(event: SubmitEvent): void {
    event.preventDefault();
    void answering.give("answer", (harness, project) => harness.tasks.answer({ project, question: id, answer: words }), { done: m.question_saved() });
  }
</script>

<form class="flex w-full flex-wrap items-center gap-1.5" onsubmit={send}>
  <Input class="h-7 min-w-48 flex-1 text-sm" aria-label={m.task_question_answer()} placeholder={m.task_question_answer()} bind:value={answer} disabled={answering.given !== undefined} />
  <Button size="xs" type="submit" disabled={words === "" || answering.given !== undefined}>{m.task_question_send()}</Button>
</form>
