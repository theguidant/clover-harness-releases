<script lang="ts">
  import MarkdownText from "../markdown-text.svelte";
  import Row from "../rows/row.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { Button } from "../ui/button/index.js";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { Task } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";
  import UserTaskDone from "./user-task-done.svelte";

  let { task }: { task: Task } = $props();
  const { open } = useProject();
  let steps = $state(false);
</script>

<Row edge="wait">
  {#snippet actions()}
    {#if task.plan !== ""}
      <Button size="xs" variant="outline" aria-expanded={steps} onclick={() => (steps = !steps)}>{steps ? m.now_hide_steps() : m.now_show_steps()}</Button>
    {/if}
    <UserTaskDone {task} />
  {/snippet}
  <Kind kind={m.now_user_task()} />
  <RowTitle onopen={() => open({ kind: "task", id: task.id })}>{task.title}</RowTitle>
  {#if task.description !== ""}<MarkdownText text={task.description} class="text-sm text-muted-foreground" />{/if}
  {#if steps}<MarkdownText text={task.plan} class="mt-2 text-sm" />{/if}
</Row>
