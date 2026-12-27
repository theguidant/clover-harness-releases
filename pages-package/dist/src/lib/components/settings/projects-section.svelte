<script lang="ts">
  import FailedNote from "../failed-note.svelte";
  import PageSection from "../rows/page-section.svelte";
  import Rows from "../rows/rows.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { Reading } from "../../harness/reading.svelte.js";
  import { m } from "../../../paraglide/messages.js";
  import AddProjectButton from "./add-project-button.svelte";
  import ProjectRow from "./project-row.svelte";

  /** The projects of this computer, or the one that is chosen. */
  const dashboard = useDashboard();
  const { known } = dashboard;
  const release = new Reading(() => dashboard.harness.releases.newest());
  void release.reread();
</script>

<PageSection title={m.projects_title()}>
  {#snippet actions()}<AddProjectButton />{/snippet}
  {#if known.state.kind === "failed"}<FailedNote>{m.projects_read_failed({ message: known.state.message })}</FailedNote>{/if}
  <Rows>
    {#each (known.value ?? []).filter(({ dir }) => dashboard.showsAll || dir === dashboard.chosen) as project (project.dir)}
      <ProjectRow {project} release={release.value} />
    {/each}
  </Rows>
</PageSection>
