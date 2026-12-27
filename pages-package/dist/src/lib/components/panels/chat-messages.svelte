<script lang="ts">
  import { Button } from "../ui/button/index.js";
  import { Skeleton } from "../ui/skeleton/index.js";
  import { useReading } from "../../harness/use-reading.svelte.js";
  import type { AgentSession } from "../../rules/derive.js";
  import { turnAt, turnsOf } from "../../rules/turns.js";
  import { m } from "../../../paraglide/messages.js";
  import TurnRow from "./turn-row.svelte";

  /** How many messages show before the rest is asked for. A long chat has hundreds. */
  const SHOWN = 30;
  /** How long a transcript rests between two reads: a long chat's is large, and its agent adds to it with every step. */
  const REST_MS = 5000;

  /** A chat's messages, the newest first, each with the replies, tool calls, check runs and commits that came after it. `at` opens the message sent last before that time. */
  let { session, at }: { session: AgentSession; at: number | undefined } = $props();
  const transcript = useReading((harness, project) => harness.sessions.transcript({ project, session: session.id }), { parts: ["activity"], restMs: REST_MS });
  const turns = $derived(turnsOf(session, transcript.value ?? null));
  const asked = $derived(at === undefined ? undefined : turnAt(turns, at)?.index);
  /** The message the person opened, or null when they closed it. Until they choose, the one asked for is open. */
  let chosen = $state<number | null>();
  let all = $state(false);
  const expanded = $derived(chosen === undefined ? asked : chosen);
  // The message asked for shows however old it is.
  const shown = $derived(all ? turns.toReversed() : turns.toReversed().slice(0, Math.max(SHOWN, asked === undefined ? 0 : turns.length - asked)));
</script>

{#if transcript.state.kind === "loading"}
  <div class="flex flex-col gap-2">
    {#each [0, 1, 2, 3] as row (row)}<Skeleton class="h-12" />{/each}
  </div>
{:else}
  {#if transcript.state.kind === "failed"}<p class="text-sm text-muted-foreground">{m.panel_messages_unavailable({ said: transcript.state.message })}</p>{/if}
  {#if turns.length === 0}
    <p class="text-sm text-muted-foreground">{m.chat_no_messages()}</p>
  {:else}
    <ol class="flex flex-col divide-y rounded-md border bg-card">
      {#each shown as turn (turn.index)}
        <TurnRow {turn} expanded={expanded === turn.index} focusAt={at} ontoggle={() => (chosen = expanded === turn.index ? null : turn.index)} />
      {/each}
    </ol>
  {/if}
  {#if shown.length < turns.length}<Button variant="ghost" size="sm" class="self-start" onclick={() => (all = true)}>{m.work_show_all({ count: turns.length })}</Button>{/if}
{/if}
