<script lang="ts" generics="T extends { project: Project }">
  import type { Snippet } from "svelte";
  import type { Project } from "../../harness/project.svelte.js";
  import ProjectScope from "../project-scope.svelte";
  import Rows from "./rows.svelte";

  /** Rows that can each be about another project. */
  let { items, id, children }: { items: readonly T[]; id: (item: T) => string; children: Snippet<[T]> } = $props();
</script>

<Rows>
  {#each items as item (`${item.project.dir} ${id(item)}`)}
    <ProjectScope project={item.project}>{@render children(item)}</ProjectScope>
  {/each}
</Rows>
