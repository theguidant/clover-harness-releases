<script lang="ts">
  import Markdown from "svelte-exmarkdown";
  import { gfmPlugin } from "svelte-exmarkdown/gfm";
  import { cn } from "../utils.js";

  const plugins = [gfmPlugin()];

  /** Text written in markdown, shown formatted. A preview shows only its first lines. */
  let { text, preview = false, class: className }: { text: string; preview?: boolean; class?: string } = $props();
</script>

<div class={cn("markdown text-sm", preview ? "line-clamp-2 text-muted-foreground" : "flex flex-col gap-2 text-foreground/90", className)}>
  <Markdown md={text} {plugins}>
    {#snippet a({ children, href })}
      <a {href} target="_blank" rel="noreferrer" class="text-primary underline underline-offset-2">{@render children?.()}</a>
    {/snippet}
    {#snippet table({ children })}
      <div class="overflow-x-auto"><table class="w-full border-collapse text-left text-xs">{@render children?.()}</table></div>
    {/snippet}
  </Markdown>
</div>

<style>
  .markdown :global {
    /* A heading in a record is a part of the panel it stands in, so it stays small. */
    h1,
    h2,
    h3,
    h4 {
      margin-top: 0.75rem;
      font-family: var(--font-sans);
      font-weight: 600;
      &:first-child {
        margin-top: 0;
      }
    }
    h1 {
      font-size: 1rem;
    }
    p {
      line-height: 1.625;
    }
    ul,
    ol {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding-left: 1.25rem;
    }
    ul {
      list-style: disc;
    }
    ol {
      list-style: decimal;
    }
    code {
      border-radius: 0.25rem;
      background: var(--muted);
      padding: 0.125rem 0.25rem;
      font-family: var(--font-mono);
      font-size: 0.85em;
    }
    pre {
      overflow-x: auto;
      border-radius: calc(var(--radius) * 0.8);
      background: var(--muted);
      padding: 0.75rem;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      code {
        padding: 0;
        background: none;
      }
    }
    th,
    td {
      border-bottom: 1px solid var(--border);
      padding: 0.25rem 0.5rem;
      vertical-align: top;
    }
    th {
      font-weight: 500;
    }
    blockquote {
      border-left: 2px solid var(--border);
      padding-left: 0.75rem;
      color: var(--muted-foreground);
    }
  }
</style>
