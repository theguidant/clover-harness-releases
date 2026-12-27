<script lang="ts">
  import FailedNote from "../failed-note.svelte";
  import { Skeleton } from "../ui/skeleton/index.js";
  import type { Monitored } from "../../harness/types.js";
  import { useReading } from "../../harness/use-reading.svelte.js";
  import { m } from "../../../paraglide/messages.js";
  import Block from "./block.svelte";
  import Happened from "./happened.svelte";
  import Printed from "./printed.svelte";
  import TranscriptRow from "./transcript-row.svelte";

  /** What a program prints is told to nobody, so it is read again this often while it is shown. */
  const FOLLOW_MS = 5000;

  /** What was read of the work itself: what was asked, its output, its latest activity and its history, each only when there is any. */
  let { work }: { work: Monitored } = $props();
  const details = useReading((harness, project) => harness.progress.show({ project, id: work.id }), { parts: ["activity"], everyMs: FOLLOW_MS });
  // A command that went to the background while it ran is noted as started twice.
  const history = $derived((details.value?.lines ?? []).filter((line, index, lines) => line.what !== "started" || lines.findIndex(({ what }) => what === "started") === index));
</script>

{#if details.state.kind === "loading"}
  <Skeleton class="h-40 shrink-0" />
{:else if details.state.kind === "failed"}
  <FailedNote>{m.monitor_details_failed({ message: details.state.message })}</FailedNote>
{:else}
  {const { asked, model, output, steps } = $derived(details.state.value)}
  {#if asked !== null}
    <Block title={work.kind === "command" ? m.monitor_command() : m.monitor_instructions()}>
      {#if model !== null}<p class="text-muted-foreground">{m.monitor_model({ model })}</p>{/if}
      <Printed text={asked} />
    </Block>
  {/if}
  {#if output !== null}
    <Block title={m.monitor_output()}>
      {#if output.end === ""}<p class="text-muted-foreground">{m.monitor_output_none()}</p>{:else}<Printed text={output.end} atEnd />{/if}
      <p class="font-mono text-xs [overflow-wrap:anywhere] text-muted-foreground">{output.file}</p>
    </Block>
  {/if}
  {#if steps.length > 0}
    <Block title={m.monitor_latest()}>
      <ol class="divide-y">
        {#each steps.toReversed() as step, index (steps.length - index)}<TranscriptRow {step} />{/each}
      </ol>
    </Block>
  {/if}
  {#if history.length > 0}
    <Block title={m.monitor_history()}>
      <ol class="divide-y">
        {#each history.toReversed() as line, index (history.length - index)}<Happened {line} {work} />{/each}
      </ol>
    </Block>
  {/if}
{/if}
