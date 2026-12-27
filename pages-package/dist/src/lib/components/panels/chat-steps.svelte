<script lang="ts">
  import Doing from "../work/doing.svelte";
  import type { Task } from "../../harness/types.js";
  import { inChatOf, type WorkCard } from "../../rules/monitor.js";
  import { m } from "../../../paraglide/messages.js";
  import Block from "./block.svelte";
  import OpenWork from "./open-work.svelte";
  import TaskLinks from "./task-links.svelte";
  import WorkLinks from "./work-links.svelte";

  /** What the chat works on: its open work with every step, then what it did before and the tasks it took. */
  let { chat, tasks }: { chat: WorkCard | undefined; tasks: readonly Task[] } = $props();
  const inChat = $derived(chat === undefined ? [] : inChatOf(chat.project.everything, chat));
  const open = $derived(inChat.filter(({ work, top }) => top && work.ended === null && !work.dismissed));
  const rest = $derived(inChat.filter((card) => !open.includes(card)));
</script>

{#if chat !== undefined}<Doing work={chat.work} />{/if}
{#each open as card (card.work.id)}<OpenWork {card} />{:else}<p class="text-sm text-muted-foreground">{m.chat_no_open_work()}</p>{/each}
{#if rest.length > 0}<Block title={m.chat_earlier_work()}><WorkLinks cards={rest} /></Block>{/if}
{#if tasks.length > 0}<Block title={m.page_tasks()}><TaskLinks {tasks} /></Block>{/if}
