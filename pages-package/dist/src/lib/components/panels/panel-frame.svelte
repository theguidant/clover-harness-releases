<script lang="ts">
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import type { Snippet } from "svelte";
  import { Button } from "../ui/button/index.js";
  import { SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet/index.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { m } from "../../../paraglide/messages.js";

  interface Props {
    title: string;
    /** A line above the title, such as a state. */
    above?: Snippet;
    about?: Snippet;
    actions?: Snippet;
    children?: Snippet;
  }

  /** The side panel's head, with its name and what can be done, above a body that scrolls. Back goes to what the panel showed before. */
  let { title, above, about, actions, children }: Props = $props();
  const dashboard = useDashboard();
</script>

<SheetHeader class="gap-1.5 border-b">
  {#if dashboard.trail.length > 1}
    <Button variant="ghost" size="xs" class="-ml-2 self-start text-muted-foreground" onclick={() => dashboard.back()}><ArrowLeft /> {m.common_back()}</Button>
  {/if}
  {#if above !== undefined}<div class="flex flex-wrap items-center gap-2 pr-8 text-xs text-muted-foreground">{@render above()}</div>{/if}
  <SheetTitle class="pr-8 font-heading text-xl leading-snug [overflow-wrap:anywhere]">{title}</SheetTitle>
  <SheetDescription>
    {#snippet child({ props })}<div {...props}>{@render about?.()}</div>{/snippet}
  </SheetDescription>
  {#if actions !== undefined}<div class="flex flex-wrap items-center gap-1.5 pt-1 empty:hidden">{@render actions()}</div>{/if}
</SheetHeader>
<div class="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4">{@render children?.()}</div>
