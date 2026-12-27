<script lang="ts">
  import FormDialog from "../form-dialog.svelte";
  import { Label } from "../ui/label/index.js";
  import { Textarea } from "../ui/textarea/index.js";
  import { SessionActions } from "../../harness/session-action.svelte.js";
  import type { AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";

  /** Asks for a message and sends it to the chat. */
  let { session, open = $bindable() }: { session: AgentSession; open: boolean } = $props();
  const actions = new SessionActions();
  const id = $props.id();
  let text = $state("");

  async function send(): Promise<boolean> {
    const sent = await actions.act(session.id, "send", text.trim());
    if (sent) {
      text = "";
    }
    return sent;
  }
</script>

<FormDialog bind:open title={m.agent_send_title({ name: session.name })} description={m.agent_send_description()} action={m.agent_send()} sending={m.agent_sending()} ready={text.trim() !== ""} {send}>
  <div class="flex flex-col gap-2">
    <Label for={id}>{m.common_message()}</Label>
    <Textarea {id} bind:value={text} placeholder={m.agent_send_placeholder()} rows={4} />
  </div>
</FormDialog>
