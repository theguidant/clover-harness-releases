<script lang="ts">
  import NeedRow from "../needs/need-row.svelte";
  import QuestionRow from "../needs/question-row.svelte";
  import Fold from "../rows/fold.svelte";
  import PageTitle from "../rows/page-title.svelte";
  import ScopedRows from "../rows/scoped-rows.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { m } from "../../../paraglide/messages.js";
  import DoneToday from "./done-today.svelte";
  import Running from "./running.svelte";

  /** What needs the owner, what the agents do, and what was finished today. The only page that says something needs them. */
  const dashboard = useDashboard();
  const needs = $derived(dashboard.projects.flatMap((project) => project.needs.map((need) => ({ project, need }))));
  const putOff = $derived(dashboard.projects.flatMap((project) => project.data.questions.filter(({ deferred }) => deferred).map((question) => ({ project, question }))));
</script>

<div class="flex flex-col gap-8">
  <div class="flex flex-col gap-4">
    <PageTitle>{needs.length === 0 ? m.brief_attention_none() : needs.length === 1 ? m.brief_attention_one() : m.brief_attention_many({ count: needs.length })}</PageTitle>
    {#if needs.length > 0}
      <ScopedRows items={needs} id={({ need }) => need.id}>
        {#snippet children({ need })}<NeedRow {need} />{/snippet}
      </ScopedRows>
    {/if}
    {#if putOff.length > 0}
      <Fold label={putOff.length === 1 ? m.now_put_off_one() : m.now_put_off_many({ count: putOff.length })}>
        <ScopedRows items={putOff} id={({ question }) => question.id}>
          {#snippet children({ question })}<QuestionRow {question} />{/snippet}
        </ScopedRows>
      </Fold>
    {/if}
  </div>
  <Running />
  <DoneToday />
</div>
