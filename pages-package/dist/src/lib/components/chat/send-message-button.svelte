<script lang="ts">
  import MessageSquare from "@lucide/svelte/icons/message-square";
  import { Button } from "../ui/button/index.js";
  import { takes, type AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";
  import SendDialog from "./send-dialog.svelte";

  /** Sends a message to a chat. Greyed out where the chat's program can't take one. */
  let { session }: { session: AgentSession } = $props();
  let asking = $state(false);
</script>

<Button size="xs" variant="outline" disabled={!takes(session, "send")} onclick={() => (asking = true)}><MessageSquare /> {m.agent_send()}</Button>
<SendDialog {session} bind:open={asking} />
