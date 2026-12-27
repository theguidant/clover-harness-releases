<script lang="ts">
  import MoreMenu from "../chat/more-menu.svelte";
  import OpenChatButton from "../chat/open-chat-button.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import RunningLine from "../work/running-line.svelte";
  import StateWord from "../work/state-word.svelte";
  import When from "../work/when.svelte";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { ms, sessionWithId } from "../../rules/derive.js";
  import { isQuietChat, lasting, type WorkCard } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";

  /** One chat, or one piece of work of a chat: how far it is, and what can be done with it. */
  let { card }: { card: WorkCard } = $props();
  const dashboard = useDashboard();
  const scope = useProject();
  const { work, project, chat } = $derived(card);
  const own = $derived(work.kind === "agent" ? work : chat);
  const session = $derived(sessionWithId(scope.project.sessions, own?.id));
  const about = $derived([work.kind === "agent" ? null : (chat?.title ?? m.monitor_no_chat()), dashboard.placeOf(project)].filter((name) => name !== null).join(", "));
</script>

<Row>
  {#snippet actions()}
    {#if session !== undefined}<OpenChatButton {session} />{/if}
    <MoreMenu {session} {card} />
  {/snippet}
  <div class="flex flex-wrap items-baseline gap-x-2">
    <RowTitle onopen={() => scope.open(own === null ? { kind: "work", id: work.id } : { kind: "chat", id: own.id })}>{work.title}</RowTitle>
    <span class="text-sm text-muted-foreground">{about}</span>
  </div>
  {#if isQuietChat(work)}
    <RowNote>{m.now_quiet_for({ duration: lasting(dashboard.now - ms(work.lastSign)) })}</RowNote>
  {:else}
    {#if work.ended === null && work.state !== "waiting"}<RunningLine {work} />{/if}
    {#if work.ended !== null || work.state !== "running"}<div class="flex flex-wrap items-center gap-x-3 text-sm"><StateWord {card} /> <When {work} /></div>{/if}
  {/if}
</Row>
