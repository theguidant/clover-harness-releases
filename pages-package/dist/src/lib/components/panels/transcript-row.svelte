<script lang="ts">
  import Bot from "@lucide/svelte/icons/bot";
  import SquareTerminal from "@lucide/svelte/icons/square-terminal";
  import User from "@lucide/svelte/icons/user";
  import MarkdownText from "../markdown-text.svelte";
  import type { TranscriptStep } from "../../harness/types.js";
  import Reply from "./reply.svelte";
  import TimedRow from "./timed-row.svelte";

  /** One step of an agent's transcript: a message, a reply, or a tool with what it was called on. */
  let { step }: { step: TranscriptStep } = $props();
</script>

{#if step.kind === "tool"}
  <TimedRow time={step.time} icon={SquareTerminal}>
    <span class="flex min-w-0 gap-2" title={step.subject}>
      <span class="shrink-0 font-medium">{step.tool}</span>
      {#if step.subject !== undefined}<code class="truncate font-mono text-xs leading-5 text-muted-foreground">{step.subject.split("\n")[0]}</code>{/if}
    </span>
  </TimedRow>
{:else if step.kind === "reply"}
  <TimedRow time={step.time} icon={Bot}><Reply text={step.text} /></TimedRow>
{:else}
  <TimedRow time={step.time} icon={User}><MarkdownText text={step.text} /></TimedRow>
{/if}
