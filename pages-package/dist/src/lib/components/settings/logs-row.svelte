<script lang="ts">
  import Trash2 from "@lucide/svelte/icons/trash-2";
  import ConfirmButton from "../confirm-button.svelte";
  import FailedNote from "../failed-note.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import { Skeleton } from "../ui/skeleton/index.js";
  import { change } from "../../harness/change.js";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { useReading } from "../../harness/use-reading.svelte.js";
  import { logsWord, sizeWord } from "../../rules/sizes.js";
  import { m } from "../../../paraglide/messages.js";

  /** The logs the project's applications write, with their size and the button that clears them: nothing else ever does. */
  const { harness } = useDashboard();
  const scope = useProject();
  const logs = useReading((from, project) => from.logs.show({ project }), { parts: [] });
  let busy = $state(false);

  async function clear(): Promise<void> {
    busy = true;
    if (await change(() => harness.logs.clear({ project: scope.project.dir }), { done: m.logs_cleared(), refused: m.logs_failed() })) {
      await logs.reread();
    }
    busy = false;
  }
</script>

<Row>
  {#snippet actions()}
    {#if logs.value !== undefined && logs.value.files > 0}
      <ConfirmButton variant="outline" disabled={busy} title={m.logs_clear_question()} consequence={m.logs_clear_consequence({ size: sizeWord(logs.value.bytes) })} action={m.logs_clear()} onconfirm={() => void clear()}>
        <Trash2 />
        {m.logs_clear()}
      </ConfirmButton>
    {/if}
  {/snippet}
  <p class="font-medium">{m.logs_title()}</p>
  {#if logs.state.kind === "loading"}
    <Skeleton class="h-5 w-64" />
  {:else if logs.state.kind === "failed"}
    <FailedNote>{logs.state.message}</FailedNote>
  {:else}
    <RowNote>{logsWord(logs.state.value)}</RowNote>
  {/if}
</Row>
