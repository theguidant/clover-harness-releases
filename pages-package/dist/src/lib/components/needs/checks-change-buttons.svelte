<script lang="ts">
  import { m } from "../../../paraglide/messages.js";
  import AnswerButtons from "./answer-buttons.svelte";

  /** Whether the owner takes in a change an agent made to the checks file, or puts the file back (TASK-131). */
  let { change }: { change: string } = $props();
</script>

<AnswerButtons
  choices={[
    { label: m.checks_change_accept(), sending: m.checks_change_accepting(), done: m.checks_change_accepted(), send: (harness, project) => harness.checks.accept({ project, change }) },
    { label: m.checks_change_decline(), sending: m.checks_change_declining(), done: m.checks_change_declined(), send: (harness, project) => harness.checks.reject({ project, change }) },
  ]}
/>
