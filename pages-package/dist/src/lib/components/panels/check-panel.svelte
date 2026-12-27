<script lang="ts">
  import CheckStatusWord from "../check-status-word.svelte";
  import MarkdownText from "../markdown-text.svelte";
  import RefusalButtons from "../needs/refusal-buttons.svelte";
  import { Button } from "../ui/button/index.js";
  import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group/index.js";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import type { CheckInfo, LogEvent } from "../../harness/types.js";
  import { ago, sessionWithId } from "../../rules/derive.js";
  import type { RunFilter } from "../../rules/targets.js";
  import { momentWord } from "../../rules/words.js";
  import { m } from "../../../paraglide/messages.js";
  import Block from "./block.svelte";
  import CallWrongButton from "./call-wrong-button.svelte";
  import CountBox from "./count-box.svelte";
  import PanelFrame from "./panel-frame.svelte";
  import RunItem from "./run-item.svelte";

  const SHOWN_RUNS = 50;
  const RUN_FILTERS: readonly { key: RunFilter; label: () => string; keep: (event: LogEvent) => boolean }[] = [
    { key: "all", label: m.trace_range_all, keep: () => true },
    { key: "findings", label: m.panel_filter_not_passed, keep: (event) => event.fired },
    { key: "overrides", label: m.words_run_overridden, keep: (event) => event.letGo !== null },
  ];

  /** A check in full: what it is for, how it stands, and every run of it. */
  let { check, runs = "all" }: { check: CheckInfo; runs?: RunFilter | undefined } = $props();
  const dashboard = useDashboard();
  const scope = useProject();
  // The panel is made anew for each check and filter it is opened with, so the filter starts from that one.
  // svelte-ignore state_referenced_locally
  let filter = $state(runs);
  let all = $state(false);
  let runsPart = $state<HTMLElement>();
  let falseAlarmsPart = $state<HTMLElement>();
  const { budgets, events } = $derived(scope.project.data);
  const kept = $derived(events.filter((event) => event.check === check.name && RUN_FILTERS.find(({ key }) => key === filter)?.keep(event)).toSorted((a, b) => b.time.localeCompare(a.time)));
  const shown = $derived(all ? kept : kept.slice(0, SHOWN_RUNS));
  const unexplained = $derived(check.falseAlarms - check.falseAlarmLines.length);

  function show(chosen: RunFilter, part: HTMLElement | undefined): void {
    filter = chosen;
    part?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  const chatOf = ({ session }: LogEvent): string => (session === null ? m.trace_lane_git() : (sessionWithId(scope.project.sessions, session)?.name ?? m.chat_untitled()));
</script>

<PanelFrame title={check.name}>
  {#snippet above()}
    <CheckStatusWord status={check.status} />
    <span>{scope.project.name}</span>
  {/snippet}
  {#snippet about()}{check.summary}{/snippet}
  {#snippet actions()}{#if check.findings > 0}<CallWrongButton check={check.name} />{/if}{/snippet}
  <div class="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
    <CountBox label={m.checks_column_runs()} value={check.runs === null ? m.checks_not_logged() : String(check.runs)} onopen={() => show("all", runsPart)} />
    <CountBox
      label={check.kind === "rule" ? m.common_notes_to_agent() : m.checks_column_findings()}
      value={String(check.kind === "rule" ? check.notes : check.findings)}
      onopen={() => show("findings", runsPart)}
    />
    <CountBox label={m.checks_column_false_alarms()} value={String(check.falseAlarms)} onopen={check.falseAlarms === 0 ? undefined : () => show("overrides", falseAlarmsPart)} />
    <CountBox label={m.checks_column_mean_time()} value={check.meanMs === null ? m.common_none() : m.checks_milliseconds({ ms: check.meanMs })} />
  </div>
  {#if check.runs === null}<p class="text-xs text-muted-foreground">{m.panel_runs_before_tool_use()}</p>{/if}
  {#if check.reported.length > 0}
    <Block title={m.panel_reported()}>
      <p class="text-xs text-muted-foreground">{m.panel_reported_help()}</p>
      <ul class="flex flex-col gap-2 text-sm">
        {#each check.reported as report (report.id)}
          <li class="rounded-md border bg-card px-3 py-2">
            <span class="font-mono text-xs text-muted-foreground">{ago(report.refusedAt, dashboard.now)}</span>
            <p class="mt-1">{report.reason}</p>
            {#if report.said !== null}<p class="mt-2 border-l-2 pl-3 text-xs whitespace-pre-line text-muted-foreground">{report.said}</p>{/if}
            <div class="mt-2 flex flex-wrap gap-1.5"><RefusalButtons id={report.id} /></div>
          </li>
        {/each}
      </ul>
    </Block>
  {/if}
  {#if check.falseAlarms > 0}
    <Block title={m.checks_column_false_alarms()} bind:ref={falseAlarmsPart}>
      <p class="text-xs text-muted-foreground">{unexplained === 1 ? m.panel_false_alarms_help_one() : m.panel_false_alarms_help_many({ count: unexplained })}</p>
      <ul class="flex flex-col gap-2 text-sm">
        {#each check.falseAlarmLines as { date, text }, index (index)}
          <li class="rounded-md border bg-card px-3 py-2">
            <span class="font-mono text-xs text-muted-foreground">{date}</span>
            <p class="mt-1">{text}</p>
          </li>
        {/each}
      </ul>
    </Block>
  {/if}
  <Block title={m.panel_status()}>
    <p class="text-xs text-muted-foreground">{check.provedOn === null ? m.panel_not_tested() : m.panel_tested_on({ date: check.provedOn })}</p>
  </Block>
  {#if check.reason !== null}<Block title={m.panel_background()}><MarkdownText text={check.reason} /></Block>{/if}
  {#if check.example !== null}<Block title={m.panel_example_it_catches()}><MarkdownText text={check.example} /></Block>{/if}
  <Block title={m.panel_runs_at()}>
    <ul class="flex flex-col gap-1 text-sm">
      {#each check.moments as moment (moment)}
        <li class="flex justify-between">
          <span>{momentWord(moment)}</span>
          <span class="font-mono text-xs text-muted-foreground">{m.panel_limit_ms({ ms: (budgets[moment] ?? 0).toLocaleString() })}</span>
        </li>
      {/each}
    </ul>
  </Block>
  <Block title={m.checks_column_runs()} bind:ref={runsPart}>
    <ToggleGroup type="single" variant="outline" size="sm" bind:value={() => filter, (value) => (filter = RUN_FILTERS.find(({ key }) => key === value)?.key ?? filter)}>
      {#each RUN_FILTERS as { key, label } (key)}<ToggleGroupItem value={key}>{label()}</ToggleGroupItem>{/each}
    </ToggleGroup>
    {#if kept.length === 0}
      <p class="text-sm text-muted-foreground">{m.panel_no_runs()}</p>
    {:else}
      <ul class="flex flex-col divide-y">
        {#each shown as run, index (kept.length - index)}<RunItem {run} label={chatOf(run)} />{/each}
      </ul>
    {/if}
    {#if shown.length < kept.length}<Button variant="ghost" size="sm" onclick={() => (all = true)}>{m.panel_runs_show_all({ count: kept.length })}</Button>{/if}
  </Block>
</PanelFrame>
