<script lang="ts">
  import ProjectScope from "../project-scope.svelte";
  import { Sheet, SheetContent } from "../ui/sheet/index.js";
  import { keepForMessages } from "../../harness/change.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import type { Inspected } from "../../rules/targets.js";
  import { m } from "../../../paraglide/messages.js";
  import ChatPanel from "./chat-panel.svelte";
  import CheckPanel from "./check-panel.svelte";
  import DecisionPanel from "./decision-panel.svelte";
  import DocPanel from "./doc-panel.svelte";
  import PanelFrame from "./panel-frame.svelte";
  import TaskPanel from "./task-panel.svelte";
  import WorkPanel from "./work-panel.svelte";

  /** The side panel every page opens. Something opened from inside it keeps what was there before, which Back returns to. Close shuts it. */
  const dashboard = useDashboard();
  const shown = $derived(dashboard.trail.at(-1));
</script>

{#snippet missing(title: string)}
  <PanelFrame {title}><p class="text-sm text-muted-foreground">{m.panel_not_in_project()}</p></PanelFrame>
{/snippet}

{#snippet panel({ project: { data, everything }, target }: Inspected)}
  {#if target.kind === "chat"}
    <ChatPanel id={target.id} tab={target.tab} at={target.at} />
  {:else if target.kind === "work"}
    {const card = $derived(everything.find(({ work }) => work.id === target.id))}
    {#if card === undefined}<PanelFrame title={m.panel_work_gone()} />{:else}<WorkPanel {card} />{/if}
  {:else if target.kind === "task"}
    {const task = $derived(data.tasks.find(({ id }) => id === target.id))}
    {#if task === undefined}{@render missing(target.id)}{:else}<TaskPanel {task} />{/if}
  {:else if target.kind === "check"}
    {const check = $derived(data.checks.find(({ name }) => name === target.id))}
    {#if check === undefined}{@render missing(target.id)}{:else}<CheckPanel {check} runs={target.runs} />{/if}
  {:else if target.kind === "decision"}
    {const decision = $derived(data.decisions.find(({ id }) => id === target.id))}
    {#if decision === undefined}{@render missing(target.id)}{:else}<DecisionPanel {decision} />{/if}
  {:else}
    <DocPanel id={target.id} />
  {/if}
{/snippet}

<Sheet bind:open={() => shown !== undefined, (open) => !open && (dashboard.trail = [])}>
  <SheetContent onInteractOutside={keepForMessages} class="w-full gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-xl">
    {#if shown !== undefined}
      <!-- What a panel was opened with is its own, so each opening is a new panel. -->
      {#key shown}
        <ProjectScope project={shown.project}>{@render panel(shown)}</ProjectScope>
      {/key}
    {/if}
  </SheetContent>
</Sheet>
