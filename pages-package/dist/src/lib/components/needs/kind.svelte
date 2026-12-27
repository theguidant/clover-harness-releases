<script lang="ts">
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import { m } from "../../../paraglide/messages.js";

  /** The kind of what a row is about, with its project when the page shows several. */
  let { kind }: { kind: string } = $props();
  const dashboard = useDashboard();
  const scope = useProject();
  const place = $derived(dashboard.placeOf(scope.project));
</script>

<p class="text-xs text-muted-foreground">{place === null ? kind : m.now_kind_in({ kind, project: place })}</p>
