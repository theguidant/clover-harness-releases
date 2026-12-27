<script lang="ts">
  import { m } from "../../../paraglide/messages.js";
  import AnswerButtons from "./answer-buttons.svelte";

  /** Whether a refusal an agent reported was a false alarm (decision-160). */
  let { id }: { id: string } = $props();
</script>

<AnswerButtons
  choices={[
    { label: m.refusal_confirm(), sending: m.refusal_confirm(), done: m.refusal_confirmed(), send: (harness, project) => harness.checks.settle({ project, id, as: "wrong" }) },
    { label: m.refusal_dismiss(), sending: m.refusal_dismiss(), done: m.refusal_dismissed(), send: (harness, project) => harness.checks.settle({ project, id, as: "right" }) },
  ]}
/>
