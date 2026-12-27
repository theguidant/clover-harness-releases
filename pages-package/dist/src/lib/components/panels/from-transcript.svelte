<script lang="ts">
  import type { Snippet } from "svelte";
  import { Skeleton } from "../ui/skeleton/index.js";
  import type { TranscriptStep } from "../../harness/types.js";
  import { useReading } from "../../harness/use-reading.svelte.js";
  import { m } from "../../../paraglide/messages.js";

  /** Something read from a session's transcript, or why it can't be. */
  let { session, children }: { session: string; children: Snippet<[readonly TranscriptStep[]]> } = $props();
  const transcript = useReading((harness, project) => harness.sessions.transcript({ project, session }), { parts: [] });
</script>

{#if transcript.state.kind === "loading"}
  <Skeleton class="h-10 w-full" />
{:else if transcript.state.kind === "failed"}
  <p class="text-muted-foreground">{m.panel_messages_unavailable({ said: transcript.state.message })}</p>
{:else}
  {@render children(transcript.state.value)}
{/if}
