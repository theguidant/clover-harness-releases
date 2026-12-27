<script lang="ts">
  import MarkdownText from "../markdown-text.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { ago } from "../../rules/derive.js";

  /** Something finished today: its name, which opens its task when there is one, when that was, and what came of it. */
  let { title, task, at, summary = "" }: { title: string; task: string | null; at: string; summary?: string } = $props();
  const dashboard = useDashboard();
  const scope = useProject();
  const place = $derived(dashboard.placeOf(scope.project));
  const when = $derived(ago(at, dashboard.now));
</script>

<Row>
  {#snippet actions()}<RowNote>{place === null ? when : `${place}, ${when}`}</RowNote>{/snippet}
  {#if task === null}<p>{title}</p>{:else}<RowTitle onopen={() => scope.open({ kind: "task", id: task })}>{title}</RowTitle>{/if}
  {#if summary !== ""}<MarkdownText text={summary} preview />{/if}
</Row>
