<script lang="ts">
  import MessagesSquare from "@lucide/svelte/icons/messages-square";
  import { Button } from "../ui/button/index.js";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import { sessionName, type AgentSession } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";

  /** The chat whose side chat a session is, and the side chats of the session, each a link that opens it. */
  let { session }: { session: AgentSession } = $props();
  const scope = useProject();
  const views = $derived(scope.project.data.sessions);
  const groups = $derived(
    [
      { label: m.side_of(), views: views.filter((view) => view.session === session.view.sideOf) },
      { label: m.side_chats(), views: views.filter((view) => view.sideOf === session.id) },
    ].filter((group) => group.views.length > 0),
  );
</script>

{#each groups as { label, views: linked } (label)}
  <span class="inline-flex min-w-0 flex-wrap items-center gap-1 text-xs text-muted-foreground">
    <MessagesSquare class="size-3 shrink-0" />
    {label}
    {#each linked as view (view.session)}
      <Button variant="link" size="xs" class="h-auto p-0" onclick={() => scope.open({ kind: "chat", id: view.session })}>{sessionName(view)}</Button>
    {/each}
  </span>
{/each}
