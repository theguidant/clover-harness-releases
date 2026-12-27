<script lang="ts">
  import type { Snippet } from "svelte";
  import { provideProject } from "../harness/dashboard.svelte.js";
  import type { Project } from "../harness/project.svelte.js";

  /** Says which project everything inside it is about: what is read, what is opened and what is changed. */
  let { project, children }: { project: Project; children: Snippet } = $props();
  provideProject(() => project);
</script>

{@render children()}
