<script lang="ts">
  import Circle from "@lucide/svelte/icons/circle";
  import CircleGauge from "@lucide/svelte/icons/circle-gauge";
  import CirclePause from "@lucide/svelte/icons/circle-pause";
  import CirclePlay from "@lucide/svelte/icons/circle-play";
  import EyeOff from "@lucide/svelte/icons/eye-off";
  import Undo2 from "@lucide/svelte/icons/undo-2";
  import type { LucideIcon } from "@lucide/svelte";
  import type { Monitored, WorkDetails } from "../../harness/types.js";
  import { countWord } from "../../rules/monitor.js";
  import { STATES } from "../../rules/monitor-states.js";
  import { m } from "../../../paraglide/messages.js";
  import TimedRow from "./timed-row.svelte";

  type Line = WorkDetails["lines"][number];

  /** One thing that happened to a piece of work. Nothing for a line that only notes where its files are. */
  let { line, work }: { line: Line; work: Monitored } = $props();

  function said(what: Line): { icon: LucideIcon; words: string } | undefined {
    switch (what.what) {
      case "placed":
        return undefined;
      case "started":
        return { icon: CirclePlay, words: m.strips_col_started() };
      case "added":
        return { icon: Circle, words: m.monitor_event_added({ step: what.step, title: what.title }) };
      case "moved": {
        const { word, icon } = STATES[what.to];
        const title = work.steps.find(({ number }) => number === what.step)?.title;
        return { icon, words: title === undefined ? word() : m.monitor_event_step({ state: word(), step: what.step, title }) };
      }
      case "counted":
        return { icon: CircleGauge, words: countWord({ done: what.done, total: what.total ?? null, unit: what.unit ?? null }) ?? String(what.done) };
      case "waited":
        return { icon: CirclePause, words: m.monitor_waits_for({ what: what.for }) };
      case "dismissed":
        return { icon: EyeOff, words: m.monitor_dismissed_one() };
      case "restored":
        return { icon: Undo2, words: m.monitor_restored() };
      case "ended": {
        const { word, icon } = STATES[what.as];
        return { icon, words: word() };
      }
    }
  }
  const shown = $derived(said(line));
</script>

{#if shown !== undefined}
  <TimedRow time={line.time} icon={shown.icon}>
    {shown.words}
    {#if (line.what === "moved" || line.what === "ended") && line.by === "user"}<span class="ml-2 text-xs text-muted-foreground">{m.monitor_by_you()}</span>{/if}
    {#if line.what === "ended" && line.note !== undefined}<p class="text-muted-foreground">{line.note}</p>{/if}
  </TimedRow>
{/if}
