<script lang="ts">
  import MoreMenu from "../chat/more-menu.svelte";
  import OpenChatButton from "../chat/open-chat-button.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { ago, type AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";

  let { session }: { session: AgentSession } = $props();
  const dashboard = useDashboard();
  const { open } = useProject();
  const check = $derived(session.events.findLast(({ blocked }) => blocked)?.check ?? null);
</script>

<Row edge="stop">
  {#snippet actions()}
    <OpenChatButton {session} />
    <MoreMenu {session} />
  {/snippet}
  <Kind kind={m.now_blocked({ ago: ago(session.last, dashboard.now) })} />
  <RowTitle onopen={() => open({ kind: "chat", id: session.id, tab: "blocked" })}>
    {check === null ? m.derive_blocked_title_unknown({ name: session.name }) : m.derive_blocked_title({ name: session.name, check })}
  </RowTitle>
  <RowNote>{m.derive_blocked_detail()}</RowNote>
</Row>
