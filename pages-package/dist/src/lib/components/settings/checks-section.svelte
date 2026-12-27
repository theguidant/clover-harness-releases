<script lang="ts">
  import ProjectScope from "../project-scope.svelte";
  import Fold from "../rows/fold.svelte";
  import PageSection from "../rows/page-section.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { isWrong } from "clover-harness/needs";
  import { m } from "../../../paraglide/messages.js";
  import CheckRows from "./check-rows.svelte";

  /** The checks of each project shown: those with a problem at once, all of them behind their count. */
  const dashboard = useDashboard();
</script>

<PageSection title={m.checks_title()}>
  {#each dashboard.projects as project (project.dir)}
    {const { checks } = $derived(project.data)}
    {const wrong = $derived(checks.filter(isWrong))}
    {const message = $derived(wrong.length === 0 ? m.checks_fold_fine({ count: checks.length }) : m.checks_fold_wrong({ count: checks.length, wrong: wrong.length }))}
    {const place = $derived(dashboard.placeOf(project))}
    <ProjectScope {project}>
      {#if wrong.length > 0}<CheckRows checks={wrong} />{/if}
      <Fold label={place === null ? message : m.app_in_project({ project: place, message })}><CheckRows {checks} /></Fold>
    </ProjectScope>
  {/each}
</PageSection>
