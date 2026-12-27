<script lang="ts">
  import type { Snippet } from "svelte";
  import ProjectScope from "../project-scope.svelte";
  import PageSection from "../rows/page-section.svelte";
  import PageTitle from "../rows/page-title.svelte";
  import RowNote from "../rows/row-note.svelte";
  import Rows from "../rows/rows.svelte";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { m } from "../../../paraglide/messages.js";
  import ChecksSection from "./checks-section.svelte";
  import NotificationsRow from "./notifications-row.svelte";
  import ProjectRecords from "./project-records.svelte";
  import ProjectsSection from "./projects-section.svelte";
  import SettingsForm from "./settings-form.svelte";

  /** The projects and their setup, their checks, what the harness does in the chosen project, and what holds for this computer. The app that shows the pages can add rows of its own to the last. */
  let { appSettings }: { appSettings: Snippet | undefined } = $props();
  const dashboard = useDashboard();
  const chosen = $derived(dashboard.showsAll ? undefined : dashboard.projects[0]);
</script>

<div class="flex flex-col gap-8">
  <PageTitle>{m.settings_title()}</PageTitle>
  <ProjectsSection />
  <ChecksSection />
  {#if chosen === undefined}
    <RowNote>{m.settings_all_about()}</RowNote>
  {:else}
    {#key chosen}
      <ProjectScope project={chosen}>
        <SettingsForm />
        <ProjectRecords />
      </ProjectScope>
    {/key}
  {/if}
  <PageSection title={m.settings_this_computer()}>
    <Rows>
      <NotificationsRow />
      {@render appSettings?.()}
    </Rows>
  </PageSection>
</div>
