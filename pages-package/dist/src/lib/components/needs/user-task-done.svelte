<script lang="ts">
  import CircleCheck from "@lucide/svelte/icons/circle-check";
  import FormDialog from "../form-dialog.svelte";
  import { Button } from "../ui/button/index.js";
  import { Input } from "../ui/input/index.js";
  import { Answering } from "../../harness/answering.svelte.js";
  import type { Task } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";

  /** Marks a task only the user can do as done, with a note for the agent when there is something to say (decision-168). */
  let { task }: { task: Task } = $props();
  const answering = new Answering();
  let open = $state(false);
  let note = $state("");

  /** Closes the dialog at once: the button in the row shows whether it went through. */
  function send(): Promise<boolean> {
    void answering.give("done", (harness, project) => harness.tasks.done({ project, task: task.id, note: note.trim() }), {
      done: m.user_task_done(),
      refused: m.user_task_failed(),
      unanswered: m.user_task_failed_retry(),
    });
    return Promise.resolve(true);
  }
</script>

<Button size="xs" disabled={answering.given !== undefined} onclick={() => (open = true)}><CircleCheck /> {m.user_task_mark()}</Button>
<FormDialog bind:open title={m.user_task_mark()} description={task.title} action={m.user_task_mark()} {send}>
  <Input aria-label={m.user_task_note()} placeholder={m.user_task_note()} bind:value={note} />
</FormDialog>
