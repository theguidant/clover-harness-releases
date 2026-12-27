<script lang="ts">
  import CheckStatusWord from "../check-status-word.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import Rows from "../rows/rows.svelte";
  import { Button } from "../ui/button/index.js";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { CheckInfo } from "../../harness/types.js";
  import { isWrong } from "clover-harness/needs";
  import type { RunFilter } from "../../rules/targets.js";
  import { m } from "../../../paraglide/messages.js";

  /** Checks, each with what they did: every count opens the runs it counts. */
  let { checks }: { checks: readonly CheckInfo[] } = $props();
  const { open } = useProject();

  function countsOf({ kind, runs, notes, findings, falseAlarms }: CheckInfo): { runs: RunFilter; word: string }[] {
    // A rule only adds a note to what the agent reads: it finds nothing, it tells.
    const found = kind === "rule" ? { count: notes, one: m.checks_notes_one, many: m.checks_notes_many } : { count: findings, one: m.checks_findings_one, many: m.checks_findings_many };
    const counts = [
      { runs: "all" as const, count: runs ?? 0, one: m.checks_runs_one, many: m.checks_runs_many },
      { runs: "findings" as const, ...found },
      { runs: "overrides" as const, count: falseAlarms, one: m.checks_false_alarms_one, many: m.checks_false_alarms_many },
    ];
    return counts.filter(({ count }) => count > 0).map(({ runs: shows, count, one, many }) => ({ runs: shows, word: count === 1 ? one() : many({ count }) }));
  }
</script>

<Rows>
  {#each checks as check (check.name)}
    <Row>
      {#snippet actions()}
        {#each countsOf(check) as { runs, word } (runs)}
          <Button size="xs" variant="ghost" class="text-muted-foreground" onclick={() => open({ kind: "check", id: check.name, runs })}>{word}</Button>
        {/each}
      {/snippet}
      <RowTitle onopen={() => open({ kind: "check", id: check.name })}>{check.name}</RowTitle>
      {#if isWrong(check)}<CheckStatusWord status={check.status} />{/if}
      {#if check.summary !== null}<RowNote>{check.summary}</RowNote>{/if}
    </Row>
  {/each}
</Rows>
