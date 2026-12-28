<script lang="ts">
  import { untrack, type Snippet } from "svelte";
  import CommandPalette from "./lib/components/command-palette.svelte";
  import FailedNote from "./lib/components/failed-note.svelte";
  import NowPage from "./lib/components/now/now-page.svelte";
  import PageHeader from "./lib/components/page-header.svelte";
  import Inspector from "./lib/components/panels/inspector.svelte";
  import SettingsPage from "./lib/components/settings/settings-page.svelte";
  import TasksPage from "./lib/components/tasks/tasks-page.svelte";
  import { Skeleton } from "./lib/components/ui/skeleton/index.js";
  import { TooltipProvider } from "./lib/components/ui/tooltip/index.js";
  import { harnessAt, type HarnessFetch } from "./lib/harness/client.js";
  import { Dashboard, provideDashboard, RECONNECT_MS, REFRESH_MS } from "./lib/harness/dashboard.svelte.js";
  import type { Place } from "./lib/rules/pages.js";
  import { shortcutOf } from "./lib/rules/shortcuts.js";
  import { m } from "./paraglide/messages.js";

  interface Props {
    /** The address of the harness's server, such as http://127.0.0.1:4747. It stays the same while the pages are shown. */
    server: string;
    /** The page to show, and the project it shows. */
    place: Place;
    /** The user went to another page or project: the app keeps the place and gives it back as `place`. */
    onplace: (place: Place) => void;
    /** How each call reaches the server, the stream of changes too. The global fetch when none is given. */
    fetch?: HarnessFetch;
    /** Whether the pages' keyboard shortcuts are on: Ctrl K or ⌘K for the search, and a page's number. On when not given. */
    shortcuts?: boolean;
    /** How often what changes by time alone is read again, the projects too, in milliseconds. 15 seconds when not given. */
    refreshMs?: number;
    /** How long to wait before a server that is gone is asked again, in milliseconds. 3 seconds when not given. */
    reconnectMs?: number;
    /** The server answers again after it was gone. It can be another version of the harness by then. */
    onreconnect?: () => void;
    /** What the app puts first in the bar at the top, such as its name. */
    brand?: Snippet;
    /** Rows the app adds to the settings of this computer, such as its theme. */
    appSettings?: Snippet;
  }

  let { server, place, onplace, fetch, shortcuts = true, refreshMs = REFRESH_MS, reconnectMs = RECONNECT_MS, onreconnect, brand, appSettings }: Props = $props();
  const dashboard = new Dashboard(
    untrack(() => harnessAt(server, fetch)),
    {
      get place() {
        return place;
      },
      onPlace: (to) => onplace(to),
      onReconnect: () => onreconnect?.(),
      get refreshMs() {
        return refreshMs;
      },
      get reconnectMs() {
        return reconnectMs;
      },
    },
  );
  provideDashboard(dashboard);

  let searching = $state(false);
  const { known, projects } = $derived(dashboard);
  const isListed = $derived(dashboard.showsAll || projects.length > 0);
  const problems = $derived(projects.flatMap((project) => project.problems.map((message) => m.app_in_project({ project: project.name, message }))));
  /** The folders on the machine's list. The server tells of the projects it knew when it was asked, so another list asks it again. */
  const folders = $derived(dashboard.present.map(({ dir }) => dir).join("\n"));

  $effect(() => dashboard.followTime());
  $effect(() => {
    if (folders !== "") {
      return untrack(() => dashboard.followChanges());
    }
    return undefined;
  });
  $effect.pre(() => dashboard.open());

  /** Whether a key press is meant for a field that takes text. */
  const isTyping = ({ target }: KeyboardEvent): boolean => target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

  function onkeydown(event: KeyboardEvent): void {
    const shortcut = shortcutOf({ key: event.key, meta: event.metaKey, ctrl: event.ctrlKey, alt: event.altKey, typing: isTyping(event) }, shortcuts);
    if (shortcut?.kind === "search") {
      event.preventDefault();
      searching = !searching;
    } else if (shortcut?.kind === "page") {
      dashboard.go({ page: shortcut.page });
    }
  }
</script>

<svelte:window {onkeydown} />

<TooltipProvider delayDuration={250}>
  <div class="flex min-h-full flex-1 flex-col">
    <PageHeader {brand} {shortcuts} onsearch={() => (searching = true)} />
    <div class="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-8 md:px-6">
      {#if dashboard.connected === false && known.state.kind === "ready"}
        <p role="status" class="rounded-md border border-sig-wait bg-sig-wait-soft px-3 py-2 text-sm">{m.app_connection_lost()}</p>
      {/if}
      {#each problems as problem (problem)}<p class="rounded-md border border-sig-stop bg-sig-stop-soft px-3 py-2 text-sm">{problem}</p>{/each}
      {#if known.state.kind === "failed"}
        <FailedNote>{m.projects_read_failed({ message: known.state.message })}</FailedNote>
      {:else if known.state.kind === "ready" && !isListed}
        <FailedNote>{m.server_project_not_listed({ dir: dashboard.chosen })}</FailedNote>
      {:else if known.state.kind === "loading" || !projects.every(({ loaded }) => loaded)}
        <Skeleton class="h-10 w-72" />
        <Skeleton class="h-28" />
        <Skeleton class="h-28" />
      {:else if dashboard.page === "now"}
        <NowPage />
      {:else if dashboard.page === "tasks"}
        <TasksPage />
      {:else}
        <SettingsPage {appSettings} />
      {/if}
    </div>
  </div>
  <Inspector />
  <CommandPalette bind:open={searching} />
</TooltipProvider>
