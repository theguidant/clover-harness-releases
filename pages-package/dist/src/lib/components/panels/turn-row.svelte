<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import GitCommitHorizontal from "@lucide/svelte/icons/git-commit-horizontal";
  import MarkdownText from "../markdown-text.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { whenShort } from "../../rules/derive.js";
  import { activityOf, type Turn } from "../../rules/turns.js";
  import { cn } from "../../utils.js";
  import { m } from "../../../paraglide/messages.js";
  import RunRow from "./run-row.svelte";
  import TimedRow from "./timed-row.svelte";
  import TranscriptRow from "./transcript-row.svelte";

  /** One message with what the agent did after it, opened in place. The run at `focusAt`, when there is one, is picked out. */
  let { turn, expanded, focusAt, ontoggle }: { turn: Turn; expanded: boolean; focusAt: number | undefined; ontoggle: () => void } = $props();
  const dashboard = useDashboard();
  const activity = $derived(expanded ? activityOf(turn) : []);
  const tools = $derived(turn.steps.filter(({ kind }) => kind === "tool").length);
  const title = $derived(turn.text ?? (turn.message === null ? m.words_moment_session_start() : m.panel_message_number({ number: turn.message })));
  /** A run picked out in the turn scrolls itself into view, so the turn doesn't. */
  const intoView = (row: HTMLElement): void => {
    if (focusAt !== undefined && expanded && !activity.some(({ kind, at }) => kind === "run" && at === focusAt)) {
      row.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };
</script>

<li {@attach intoView} class="flex flex-col">
  <button type="button" aria-expanded={expanded} onclick={ontoggle} class={cn("flex items-start gap-1.5 px-3 py-2 text-left text-sm hover:bg-muted/60", expanded && "bg-muted/60")}>
    <ChevronRight class={cn("mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform", expanded && "rotate-90")} />
    <span class="flex min-w-0 flex-1 flex-col gap-0.5">
      <span class={cn("line-clamp-2", turn.text === null && "text-muted-foreground")}>{title}</span>
      <span class="tabular flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        <span>{whenShort(turn.start, dashboard.now)}</span>
        {#if tools > 0}<span>{tools === 1 ? m.panel_tool_calls_one() : m.panel_tool_calls_many({ count: tools })}</span>{/if}
        {#if turn.blocks > 0}<span class="text-sig-stop">{m.trace_lane_blocked({ count: turn.blocks })}</span>{/if}
        {#if turn.commits.length > 0}<span class="text-sig-done">{turn.commits.length === 1 ? m.brief_commits_one() : m.brief_commits_many({ count: turn.commits.length })}</span>{/if}
      </span>
    </span>
  </button>
  {#if expanded}
    <div class="flex flex-col gap-1 border-t border-dashed px-3 py-2">
      {#if turn.text !== null}<div class="rounded-md bg-muted/60 px-3 py-2"><MarkdownText text={turn.text} /></div>{/if}
      <ul class="flex flex-col divide-y divide-dashed">
        {#each activity as item, index (index)}
          {#if item.kind === "step"}
            <TranscriptRow step={item.step} />
          {:else if item.kind === "run"}
            <RunRow event={item.event} focused={item.at === focusAt} />
          {:else}
            <TimedRow time={item.commit.time} icon={GitCommitHorizontal}>
              <span class="flex min-w-0 gap-2">
                <span class="shrink-0 font-mono text-xs leading-5">{item.commit.hash.slice(0, 7)}</span>
                <span class="truncate">{item.commit.subject}</span>
              </span>
            </TimedRow>
          {/if}
        {/each}
      </ul>
    </div>
  {/if}
</li>
