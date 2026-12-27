<script lang="ts">
  import FolderGit2 from "@lucide/svelte/icons/folder-git-2";
  import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger } from "./ui/select/index.js";
  import { useDashboard } from "../harness/dashboard.svelte.js";
  import { ALL_PROJECTS } from "../rules/pages.js";
  import { m } from "../../paraglide/messages.js";

  /** The choice at the top: one project or all of them. Every page shows only what is chosen here. */
  const dashboard = useDashboard();
  const name = $derived(dashboard.showsAll ? m.app_all_projects() : (dashboard.present.find(({ dir }) => dir === dashboard.chosen)?.name ?? dashboard.chosen));
</script>

<Select type="single" bind:value={() => dashboard.chosen, (project) => dashboard.go({ project })}>
  <SelectTrigger size="sm" aria-label={m.app_project_choice()} class="max-w-56 min-w-0">
    <FolderGit2 aria-hidden="true" />
    <span class="truncate">{name}</span>
  </SelectTrigger>
  <SelectContent align="start">
    <SelectItem value={ALL_PROJECTS} label={m.app_all_projects()} />
    <SelectSeparator />
    {#each dashboard.present as { dir, name: label } (dir)}<SelectItem value={dir} title={dir} {label} />{/each}
  </SelectContent>
</Select>
