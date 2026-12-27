<script lang="ts">
  import MoreMenu from "../chat/more-menu.svelte";
  import OpenChatButton from "../chat/open-chat-button.svelte";
  import SendMessageButton from "../chat/send-message-button.svelte";
  import SessionPlace from "../chat/session-place.svelte";
  import SideChatLinks from "../chat/side-chat-links.svelte";
  import Sep from "../sep.svelte";
  import SignalBadge from "../signal-badge.svelte";
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs/index.js";
  import StateWord from "../work/state-word.svelte";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { ago, clock, sessionWithId } from "../../rules/derive.js";
  import type { ChatTab } from "../../rules/targets.js";
  import { m } from "../../../paraglide/messages.js";
  import ChatMessages from "./chat-messages.svelte";
  import ChatSteps from "./chat-steps.svelte";
  import PanelFrame from "./panel-frame.svelte";
  import RunItem from "./run-item.svelte";
  import { momentWord } from "../../rules/words.js";

  /** A chat of an agent: what it works on, its messages, and what the checks blocked in it. */
  let { id, tab = "steps", at }: { id: string; tab?: ChatTab | undefined; at?: number | undefined } = $props();
  const dashboard = useDashboard();
  const scope = useProject();
  const session = $derived(sessionWithId(scope.project.sessions, id));
  const chat = $derived(scope.project.everything.find(({ work }) => work.kind === "agent" && (session?.ids ?? [id]).includes(work.id)));
  const blocked = $derived((session?.events ?? []).filter((event) => event.blocked).toReversed());
  // The panel is made anew for each chat it is opened with, so the tab starts from the one asked for.
  // svelte-ignore state_referenced_locally
  let shown = $state<string>(at === undefined ? tab : "messages");
</script>

<PanelFrame title={session?.name ?? chat?.work.title ?? m.chat_untitled()}>
  {#snippet above()}
    {#if chat !== undefined}<StateWord card={chat} />{:else if session !== undefined}<SignalBadge signal={session.signal} />{/if}
    <span>{scope.project.name}</span>
    {#if session !== undefined}<SessionPlace {session} />{/if}
  {/snippet}
  {#snippet about()}
    {#if session !== undefined}
      <span class="flex flex-wrap gap-x-1">
        {session.agent}<Sep />{m.panel_started({ time: clock(session.first) })}<Sep />{m.brief_last_seen({ ago: ago(session.last, dashboard.now) })}
      </span>
      <SideChatLinks {session} />
    {/if}
  {/snippet}
  {#snippet actions()}
    {#if session !== undefined}
      <OpenChatButton {session} variant="default" />
      <SendMessageButton {session} />
      <MoreMenu {session} />
    {/if}
  {/snippet}
  <Tabs bind:value={shown}>
    <TabsList class="w-full">
      <TabsTrigger value="steps">{m.chat_tab_steps()}</TabsTrigger>
      <TabsTrigger value="messages">{m.common_messages()}</TabsTrigger>
      <TabsTrigger value="blocked">{m.chat_tab_blocked({ count: blocked.length })}</TabsTrigger>
    </TabsList>
    <TabsContent value={shown} class="mt-3 flex flex-col gap-4">
      {#if shown === "steps"}
        <ChatSteps {chat} tasks={session?.tasks ?? []} />
      {:else if shown === "messages"}
        {#if session !== undefined}<ChatMessages {session} {at} />{/if}
      {:else if blocked.length === 0}
        <p class="text-sm text-muted-foreground">{m.chat_no_blocked()}</p>
      {:else}
        <ul class="divide-y">
          {#each blocked as run, index (blocked.length - index)}<RunItem {run} label={run.check ?? momentWord(run.moment)} />{/each}
        </ul>
      {/if}
    </TabsContent>
  </Tabs>
</PanelFrame>
