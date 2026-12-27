<script lang="ts">
  import ShieldCheck from "@lucide/svelte/icons/shield-check";
  import { Button } from "../ui/button/index.js";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { LogEvent } from "../../harness/types.js";
  import { letGoWord, momentWord, RUN_RESULTS } from "../../rules/words.js";
  import { cn } from "../../utils.js";
  import { m } from "../../../paraglide/messages.js";
  import Printed from "./printed.svelte";
  import TimedRow from "./timed-row.svelte";

  /** One check run among what an agent did. The run a turn was opened for is picked out, with its message shown. */
  let { event, focused }: { event: LogEvent; focused: boolean } = $props();
  const { open } = useProject();
  const { check, said, letGo } = $derived(event);
  const result = $derived(RUN_RESULTS[event.result]);
  /** The person's choice to show or hide the message. Until they choose, a picked-out run shows it. */
  let chosen = $state<boolean>();
  const shown = $derived(chosen ?? focused);
  const intoView = (row: HTMLElement): void => {
    if (focused) {
      row.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  };
</script>

<TimedRow time={event.time} icon={ShieldCheck}>
  <div {@attach intoView} class={cn(focused && "-mx-2 rounded-md bg-sig-wait-soft px-2 py-1")}>
    <span class="flex flex-wrap items-center gap-x-2">
      {#if check === null}
        <span>{momentWord(event.moment)}</span>
      {:else}
        <button type="button" class="font-medium hover:text-primary hover:underline" onclick={() => open({ kind: "check", id: check })}>{check}</button>
      {/if}
      <span class="text-xs" style:color={result.color}>{result.word}</span>
      <span class="text-xs text-muted-foreground">{m.panel_moment_duration({ moment: momentWord(event.moment), ms: event.durationMs })}</span>
      {#if said !== null}
        <Button size="xs" variant="link" class="h-auto px-0" aria-expanded={shown} onclick={() => (chosen = !shown)}>{shown ? m.panel_run_hide_message() : m.panel_run_show_message()}</Button>
      {/if}
    </span>
    {#if shown && said !== null}<Printed text={said} />{/if}
    {#if letGo !== null}<p class="text-xs text-muted-foreground">{letGoWord(letGo)}</p>{/if}
  </div>
</TimedRow>
