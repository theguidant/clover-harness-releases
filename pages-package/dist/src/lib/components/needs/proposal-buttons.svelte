<script lang="ts">
  import { m } from "../../../paraglide/messages.js";
  import AnswerButtons from "./answer-buttons.svelte";

  /** Accept and Decline on a proposed rule (decision-145). */
  let { id }: { id: string } = $props();
</script>

<AnswerButtons
  choices={[
    { label: m.owner_proposal_add(), sending: m.common_adding(), done: m.owner_proposal_accepted(), send: (harness, project) => harness.rules.accept({ project, decision: id }) },
    { label: m.owner_proposal_decline(), sending: m.owner_proposal_decline(), done: m.owner_proposal_declined(), send: (harness, project) => harness.rules.reject({ project, decision: id }) },
  ]}
/>
