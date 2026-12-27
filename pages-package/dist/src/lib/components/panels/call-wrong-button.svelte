<script lang="ts">
  import Flag from "@lucide/svelte/icons/flag";
  import FormDialog from "../form-dialog.svelte";
  import { Button } from "../ui/button/index.js";
  import { Label } from "../ui/label/index.js";
  import { Textarea } from "../ui/textarea/index.js";
  import { change } from "../../harness/change.js";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { m } from "../../../paraglide/messages.js";

  /** Reports a false alarm on a check: asks for the reason, then adds a false-alarm line for the check to Corrections. */
  let { check }: { check: string } = $props();
  const { harness } = useDashboard();
  const scope = useProject();
  const id = $props.id();
  let open = $state(false);
  let said = $state("");
  const words = $derived(said.replace(/\s+/g, " ").trim());

  async function send(): Promise<boolean> {
    const reported = await change(() => harness.checks.wrong({ project: scope.project.dir, check, said: words }), {
      done: m.checks_false_alarm_reported(),
      refused: m.checks_false_alarm_failed(),
      unanswered: m.checks_false_alarm_failed_retry(),
    });
    if (reported) {
      said = "";
    }
    return reported;
  }
</script>

<Button size="xs" variant="outline" onclick={() => (open = true)}><Flag /> {m.checks_report_false_alarm()}</Button>
<FormDialog bind:open title={m.checks_false_alarm_title({ check })} description={m.checks_false_alarm_description()} action={m.checks_report_false_alarm()} sending={m.checks_reporting()} ready={words !== ""} {send}>
  <div class="flex flex-col gap-2">
    <Label for={id}>{m.checks_false_alarm_reason()}</Label>
    <Textarea {id} bind:value={said} placeholder={m.checks_false_alarm_placeholder()} rows={3} />
  </div>
</FormDialog>
