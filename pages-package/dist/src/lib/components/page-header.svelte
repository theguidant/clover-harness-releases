<script lang="ts">
  import Search from "@lucide/svelte/icons/search";
  import type { Snippet } from "svelte";
  import { Button } from "./ui/button/index.js";
  import { Kbd } from "./ui/kbd/index.js";
  import { useDashboard } from "../harness/dashboard.svelte.js";
  import { PAGES } from "../rules/pages.js";
  import { cn } from "../utils.js";
  import { m } from "../../paraglide/messages.js";
  import ProjectPicker from "./project-picker.svelte";

  /** The top of every page: what the app puts first, such as its name, then the project shown, the pages and search. */
  let { brand, shortcuts, onsearch }: { brand: Snippet | undefined; shortcuts: boolean; onsearch: () => void } = $props();
  const dashboard = useDashboard();
</script>

<header class="sticky top-0 z-30 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
  <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 md:px-6">
    {@render brand?.()}
    <ProjectPicker />
    <nav aria-label={m.app_views_nav()} class="flex items-center gap-0.5 max-sm:order-last max-sm:-ml-3 max-sm:w-full">
      {#each PAGES as { key, name } (key)}
        <button
          type="button"
          onclick={() => dashboard.go({ page: key })}
          aria-current={dashboard.page === key ? "page" : undefined}
          class={cn("rounded-md px-3 py-1.5 text-sm transition-colors", dashboard.page === key ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
        >
          {name()}
        </button>
      {/each}
    </nav>
    <Button variant="outline" size="sm" class="ml-auto text-muted-foreground" aria-label={m.app_search()} onclick={onsearch}>
      <Search />
      <span class="hidden items-center gap-1.5 sm:inline-flex">{m.app_search()}{#if shortcuts}<Kbd>{m.app_search_shortcut()}</Kbd>{/if}</span>
    </Button>
  </div>
</header>
