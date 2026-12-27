<script lang="ts">
  import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "./ui/command/index.js";
  import { useDashboard } from "../harness/dashboard.svelte.js";
  import type { Project } from "../harness/project.svelte.js";
  import { byNumber, CHECK_STATUS } from "../rules/derive.js";
  import { PAGES } from "../rules/pages.js";
  import type { Target } from "../rules/targets.js";
  import { m } from "../../paraglide/messages.js";
  import Lamp from "./lamp.svelte";

  /** Jumps to a page, a chat, a task, a check or a decision of any project shown. */
  let { open = $bindable() }: { open: boolean } = $props();
  const dashboard = useDashboard();
  const { projects } = $derived(dashboard);

  function go(project: Project, target: Target): void {
    open = false;
    dashboard.inspect(project, target);
  }
</script>

{#snippet place(project: Project)}
  {#if dashboard.showsAll}<CommandShortcut class="tracking-normal">{project.name}</CommandShortcut>{/if}
{/snippet}

{#snippet numbered(project: Project, id: string, title: string)}
  <span class="shrink-0 font-mono text-xs whitespace-nowrap text-muted-foreground">{id}</span>
  <span class="truncate">{title}</span>
  {@render place(project)}
{/snippet}

<CommandDialog bind:open class="sm:max-w-xl" title={m.app_search()} description={m.app_search_description()}>
  <CommandInput placeholder={m.app_search_placeholder()} />
  <CommandList>
    <CommandEmpty>{m.app_search_empty()}</CommandEmpty>
    <CommandGroup heading={m.app_views()}>
      {#each PAGES as { key, name, about }, index (key)}
        <CommandItem
          value={`page ${name()}`}
          onSelect={() => {
            open = false;
            dashboard.go({ page: key });
          }}
        >
          {name()}
          <span class="text-muted-foreground">{about()}</span>
          <CommandShortcut>{index + 1}</CommandShortcut>
        </CommandItem>
      {/each}
    </CommandGroup>
    <CommandGroup heading={m.search_chats()}>
      {#each projects as project (project.dir)}
        {#each project.sessions as { id, name, signal, currentTask } (id)}
          <CommandItem value={`chat ${name} ${id} ${currentTask?.id ?? ""}`} onSelect={() => go(project, { kind: "chat", id })}>
            <Lamp {signal} />
            <span class="truncate">{name}</span>
            {@render place(project)}
          </CommandItem>
        {/each}
      {/each}
    </CommandGroup>
    <CommandGroup heading={m.page_tasks()}>
      {#each projects as project (project.dir)}
        {#each project.data.tasks.toSorted(byNumber).toReversed() as { id, title } (id)}
          <CommandItem value={`${id} ${title} ${project.name}`} onSelect={() => go(project, { kind: "task", id })}>{@render numbered(project, id, title)}</CommandItem>
        {/each}
      {/each}
    </CommandGroup>
    <CommandGroup heading={m.checks_title()}>
      {#each projects as project (project.dir)}
        {#each project.data.checks as { name, status } (name)}
          <CommandItem value={`check ${name} ${project.name}`} onSelect={() => go(project, { kind: "check", id: name })}>
            {name}
            <span class="text-muted-foreground">{CHECK_STATUS[status].word}</span>
            {@render place(project)}
          </CommandItem>
        {/each}
      {/each}
    </CommandGroup>
    <CommandGroup heading={m.work_decisions()}>
      {#each projects as project (project.dir)}
        {#each project.data.decisions.toReversed() as { id, title } (id)}
          <CommandItem value={`${id} ${title} ${project.name}`} onSelect={() => go(project, { kind: "decision", id })}>{@render numbered(project, id, title)}</CommandItem>
        {/each}
      {/each}
    </CommandGroup>
  </CommandList>
</CommandDialog>
