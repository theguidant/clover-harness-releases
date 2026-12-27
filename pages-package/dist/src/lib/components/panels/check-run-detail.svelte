<script lang="ts">
  import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
  import MarkdownText from "../markdown-text.svelte";
  import Sep from "../sep.svelte";
  import { Button } from "../ui/button/index.js";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { LogEvent } from "../../harness/types.js";
  import { clock, ms } from "../../rules/derive.js";
  import { blockedCall, messageAt } from "../../rules/turns.js";
  import { letGoWord, momentWord } from "../../rules/words.js";
  import { m } from "../../../paraglide/messages.js";
  import FromTranscript from "./from-transcript.svelte";
  import Printed from "./printed.svelte";

  /** One check run in full: when it ran and for how long, what it blocked, the message it happened in, the check's message to the agent, and how the agent got past it. */
  let { run }: { run: LogEvent } = $props();
  const { open } = useProject();
  const { session, said, letGo } = $derived(run);
</script>

<div class="@container flex flex-col gap-3">
  <p class="text-xs text-muted-foreground">{momentWord(run.moment)}<Sep />{m.checks_milliseconds({ ms: run.durationMs })}</p>
  <div class="grid gap-4 text-sm @3xl:grid-cols-2">
    {#if session !== null && run.moment === "before-action" && run.result === "blocked" && said !== null}
      <section class="flex min-w-0 flex-col gap-1.5 @3xl:col-span-2">
        <h4 class="text-xs font-medium text-muted-foreground">{m.panel_blocked_action()}</h4>
        <FromTranscript {session}>
          {#snippet children(steps)}
            {const call = $derived(blockedCall(steps, run))}
            {#if call === undefined}
              <p class="text-muted-foreground">{m.panel_blocked_action_missing()}</p>
            {:else}
              <p class="font-mono text-xs text-muted-foreground">{call.tool}</p>
              {#if call.subject !== undefined}<Printed text={call.subject} />{/if}
            {/if}
          {/snippet}
        </FromTranscript>
      </section>
    {/if}
    <section class="flex min-w-0 flex-col gap-1.5">
      <h4 class="text-xs font-medium text-muted-foreground">{m.panel_your_message()}</h4>
      {#if session === null}
        <p class="text-muted-foreground">{m.panel_no_message_terminal()}</p>
      {:else}
        <FromTranscript {session}>
          {#snippet children(steps)}
            {const message = $derived(messageAt(steps, ms(run.time)))}
            {#if message === undefined}
              <p class="text-muted-foreground">{m.panel_before_first_message()}</p>
            {:else}
              <div class="max-h-48 overflow-y-auto rounded-md border bg-background px-3 py-2">
                <p class="mb-1 font-mono text-xs text-muted-foreground">{clock(message.time)}</p>
                <MarkdownText text={message.text} />
              </div>
            {/if}
          {/snippet}
        </FromTranscript>
        <Button variant="outline" size="sm" class="self-start" onclick={() => open({ kind: "chat", id: session, at: ms(run.time) })}>{m.panel_open_turn()} <ArrowUpRight /></Button>
      {/if}
    </section>
    <section class="flex min-w-0 flex-col gap-1.5">
      <h4 class="text-xs font-medium text-muted-foreground">{m.trace_runs_message()}</h4>
      {#if said !== null}
        <Printed text={said} />
      {:else}
        <p class="text-muted-foreground">{run.fired ? m.panel_message_not_recorded() : m.panel_check_passed_none()}</p>
      {/if}
      {#if letGo !== null}
        <h4 class="mt-2 text-xs font-medium text-muted-foreground">{m.words_run_overridden()}</h4>
        <p>{letGoWord(letGo)}</p>
      {/if}
    </section>
  </div>
</div>
