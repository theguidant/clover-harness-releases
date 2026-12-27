<script lang="ts">
  import MarkdownText from "../markdown-text.svelte";
  import { Button } from "../ui/button/index.js";
  import { m } from "../../../paraglide/messages.js";

  /** A reply longer than this shows its first lines until it is opened. */
  const LONG_REPLY = 600;

  let { text }: { text: string } = $props();
  let all = $state(false);
  const long = $derived(text.length > LONG_REPLY);
</script>

<div class="flex flex-col items-start gap-1">
  <MarkdownText {text} class={long && !all ? "max-h-36 overflow-hidden" : ""} />
  {#if long}
    <Button size="xs" variant="link" class="h-auto px-0" onclick={() => (all = !all)}>{all ? m.panel_reply_show_less() : m.panel_reply_show_all()}</Button>
  {/if}
</div>
