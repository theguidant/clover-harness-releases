<script lang="ts">
  import FailedNote from "../failed-note.svelte";
  import MarkdownText from "../markdown-text.svelte";
  import { Skeleton } from "../ui/skeleton/index.js";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import { useReading } from "../../harness/use-reading.svelte.js";
  import { m } from "../../../paraglide/messages.js";
  import PanelFrame from "./panel-frame.svelte";

  /** A Backlog.md document in full, current or a record. */
  let { id }: { id: string } = $props();
  const scope = useProject();
  const doc = useReading((harness, project) => harness.work.doc({ project, id }), { parts: ["work"] });
  const current = $derived(scope.project.data.currentDocs.find((entry) => entry.id === id));
</script>

<PanelFrame title={doc.value?.title ?? current?.title ?? m.panel_document()}>
  {#snippet above()}
    <span>{id}</span>
    <span>{scope.project.name}</span>
  {/snippet}
  {#snippet about()}{current === undefined ? m.panel_record() : m.panel_current_document()}{/snippet}
  {#if doc.state.kind === "loading"}
    <Skeleton class="h-40" />
  {:else if doc.state.kind === "failed"}
    <FailedNote>{m.panel_doc_load_failed({ message: doc.state.message })}</FailedNote>
  {:else}
    <MarkdownText text={doc.state.value.body} />
  {/if}
</PanelFrame>
