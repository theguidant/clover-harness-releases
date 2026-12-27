<script lang="ts">
  import MoreMenu from "../chat/more-menu.svelte";
  import OpenChatButton from "../chat/open-chat-button.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { sessionWithId } from "../../rules/derive.js";
  import { whyStuck, type WorkCard } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";

  let { card }: { card: WorkCard } = $props();
  const dashboard = useDashboard();
  const scope = useProject();
  const { work, chat } = $derived(card);
  const session = $derived(sessionWithId(scope.project.sessions, chat?.id));
</script>

<Row edge={work.state === "stalled" ? "stop" : "wait"}>
  {#snippet actions()}
    {#if session !== undefined}<OpenChatButton {session} />{/if}
    <MoreMenu {session} {card} />
  {/snippet}
  <Kind kind={m.now_agent({ name: chat === null ? m.monitor_no_chat() : chat.title })} />
  <RowTitle onopen={() => scope.open(chat === null ? { kind: "work", id: work.id } : { kind: "chat", id: chat.id })}>{work.title}</RowTitle>
  <RowNote>{whyStuck(work, dashboard.now)}</RowNote>
</Row>
