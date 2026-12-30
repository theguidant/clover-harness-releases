<script lang="ts">
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import type { ChecksChange } from "../../harness/types.js";
  import { m } from "../../../paraglide/messages.js";
  import ChecksChangeButtons from "./checks-change-buttons.svelte";
  import Kind from "./kind.svelte";
  import Quote from "./quote.svelte";

  /** A change an agent made to the checks file, which counts once the owner accepts it: each check and what changed in it. */
  let { change }: { change: ChecksChange } = $props();
  const HEADINGS = { added: m.checks_change_added, removed: m.checks_change_removed, changed: m.checks_change_changed } as const;
  const shown = (value: string | null): string => value ?? m.checks_change_none();
</script>

<Row edge="wait">
  {#snippet actions()}<ChecksChangeButtons change={change.id} />{/snippet}
  <Kind kind={m.now_checks_change()} />
  <p class="font-medium">{m.checks_change_title()}</p>
  <RowNote>{change.why ?? m.checks_change_no_reason()}</RowNote>
  {#each change.checks as { name, change: how, fields } (name)}
    <Quote title={HEADINGS[how]({ name })} text={fields.map(({ field, was, now }) => m.checks_change_field({ field, was: shown(was), now: shown(now) })).join("\n")} />
  {/each}
</Row>
