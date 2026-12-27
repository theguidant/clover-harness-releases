<script lang="ts">
  import MessageSquare from "@lucide/svelte/icons/message-square";
  import MoreMenu from "../chat/more-menu.svelte";
  import OpenChatButton from "../chat/open-chat-button.svelte";
  import { Button } from "../ui/button/index.js";
  import Doing from "../work/doing.svelte";
  import Share from "../work/share.svelte";
  import StateWord from "../work/state-word.svelte";
  import Steps from "../work/steps.svelte";
  import When from "../work/when.svelte";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import { sessionWithId } from "../../rules/derive.js";
  import { isUp, type WorkCard } from "../../rules/monitor.js";
  import { KINDS } from "../../rules/monitor-states.js";
  import { m } from "../../../paraglide/messages.js";
  import PanelFrame from "./panel-frame.svelte";
  import WorkDetails from "./work-details.svelte";

  /** All there is to see of one piece of work: its steps, what was asked, its output and what happened when. */
  let { card }: { card: WorkCard } = $props();
  const scope = useProject();
  const { work, chat } = $derived(card);
  const { task } = $derived(work);
  const session = $derived(sessionWithId(scope.project.sessions, chat?.id));
</script>

<PanelFrame title={work.title}>
  {#snippet above()}
    <StateWord {card} />
    <span>{scope.project.name}</span>
    <When {work} />
  {/snippet}
  {#snippet about()}{chat === null ? m.monitor_no_chat() : KINDS[work.kind].word()}{/snippet}
  {#snippet actions()}
    {#if session !== undefined}<OpenChatButton {session} variant="default" />{/if}
    {#if chat !== null}
      <Button size="xs" variant="outline" class="max-w-72 min-w-0 shrink" title={chat.title} onclick={() => scope.open({ kind: "chat", id: chat.id })}>
        <MessageSquare /> <span class="truncate">{chat.title}</span>
      </Button>
    {/if}
    {#if task !== null}<Button size="xs" variant="outline" onclick={() => scope.open({ kind: "task", id: task })}>{task}</Button>{/if}
    <MoreMenu {card} />
  {/snippet}
  <div class="flex flex-col gap-5 text-sm">
    {#if work.ended === null && !isUp(work)}<Share {work} />{/if}
    <Doing {work} />
    <Steps {card} />
    <WorkDetails {work} />
  </div>
</PanelFrame>
