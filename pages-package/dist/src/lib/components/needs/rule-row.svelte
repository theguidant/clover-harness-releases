<script lang="ts">
  import Row from "../rows/row.svelte";
  import type { RuleProposal } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";
  import ProposalButtons from "./proposal-buttons.svelte";
  import Quote from "./quote.svelte";

  let { proposal }: { proposal: RuleProposal } = $props();
</script>

<Row edge="wait">
  {#snippet actions()}<ProposalButtons id={proposal.id} />{/snippet}
  <Kind kind={m.now_rule()} />
  <p class="font-medium">{proposal.about}</p>
  <p class="text-sm whitespace-pre-line">{proposal.rule}</p>
  <Quote title={m.brief_corrections()} text={proposal.context} />
</Row>
