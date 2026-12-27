<script lang="ts">
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { CheckInfo } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";
  import Quote from "./quote.svelte";
  import RefusalButtons from "./refusal-buttons.svelte";

  let { report }: { report: CheckInfo["reported"][number] } = $props();
  const { open } = useProject();
</script>

<Row edge="wait">
  {#snippet actions()}<RefusalButtons id={report.id} />{/snippet}
  <Kind kind={m.now_report()} />
  <RowTitle onopen={() => open({ kind: "check", id: report.check })}>{report.check}</RowTitle>
  <RowNote>{report.reason}</RowNote>
  {#if report.said !== null}<Quote title={m.refusal_message()} text={report.said} />{/if}
</Row>
