<script lang="ts">
  import MarkdownText from "../markdown-text.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { Decision } from "../../harness/types.js";
  import { clock } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";
  import PanelFrame from "./panel-frame.svelte";

  /** What was decided. */
  let { decision }: { decision: Decision } = $props();
  const scope = useProject();
</script>

<PanelFrame title={decision.title}>
  {#snippet above()}
    <span class="first-letter:uppercase">{decision.status}</span>
    <span>{decision.id}</span>
    <span>{scope.project.name}</span>
  {/snippet}
  {#snippet about()}{decision.date === null ? m.work_undated() : clock(decision.date)}{/snippet}
  <MarkdownText text={decision.decision} />
</PanelFrame>
