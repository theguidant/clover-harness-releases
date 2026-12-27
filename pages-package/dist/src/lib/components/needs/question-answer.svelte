<script lang="ts">
  import MarkdownText from "../markdown-text.svelte";
  import { Button } from "../ui/button/index.js";
  import { Input } from "../ui/input/index.js";
  import { Answering } from "../../harness/answering.svelte.js";
  import type { OpenQuestion } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";

  const REPLIES = [
    { reply: "accept", label: m.settings_yes, variant: "default" },
    { reply: "reject", label: m.settings_no, variant: "outline" },
    { reply: "defer", label: m.question_later, variant: "outline" },
  ] as const;

  /** What the agent recommends for a question, which Yes accepts, with a note and Yes, No and Later (decision-152). A question put off has no Later. */
  let { question }: { question: OpenQuestion } = $props();
  const answering = new Answering();
  let note = $state("");
</script>

<div class="flex w-full flex-col gap-2">
  {#if question.recommendation !== ""}
    <div class="border-l-2 pl-3 text-sm">
      <p class="text-xs font-medium text-muted-foreground">{m.question_recommendation()}</p>
      <MarkdownText text={question.recommendation} />
    </div>
  {/if}
  <div class="flex flex-wrap items-center gap-1.5">
    <Input class="h-7 min-w-48 flex-1 text-sm" aria-label={m.question_note()} placeholder={m.question_note()} bind:value={note} disabled={answering.given !== undefined} />
    <div class="flex gap-1.5">
      {#each REPLIES.filter(({ reply }) => reply !== "defer" || !question.deferred) as { reply, label, variant } (reply)}
        <Button
          size="xs"
          {variant}
          disabled={answering.given !== undefined}
          onclick={() => void answering.give(reply, (harness, project) => harness.decisions[reply]({ project, decision: question.id, note: note.trim() }), { done: m.question_saved() })}
        >
          {label()}
        </Button>
      {/each}
    </div>
  </div>
</div>
