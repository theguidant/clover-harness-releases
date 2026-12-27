<script lang="ts">
  import BellRing from "@lucide/svelte/icons/bell-ring";
  import FailedNote from "../failed-note.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import { Button } from "../ui/button/index.js";
  import { Skeleton } from "../ui/skeleton/index.js";
  import { Switch } from "../ui/switch/index.js";
  import { change } from "../../harness/change.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { Reading } from "../../harness/reading.svelte.js";
  import { m } from "../../../paraglide/messages.js";

  /** The switch for the notifications of the task monitor, which holds for every project on this machine. */
  const { notifications } = useDashboard().harness;
  const setting = new Reading(() => notifications.show());
  void setting.reread();
  let busy = $state(false);
  const available = $derived(setting.value?.available === true);
  const on = $derived(setting.value?.on === true);

  async function run(send: () => Promise<unknown>, done: string): Promise<void> {
    busy = true;
    await change(send, { done, refused: m.notifications_failed() });
    await setting.reread();
    busy = false;
  }
  const turn = (to: boolean): void => void run(() => notifications.set({ on: to }), to ? m.notifications_turned_on() : m.notifications_turned_off());
</script>

<Row>
  {#snippet actions()}
    {#if available}
      {#if on}
        <Button size="xs" variant="outline" disabled={busy} title={m.notifications_permission_help()} onclick={() => void run(() => notifications.test(), m.notifications_test_sent())}>
          <BellRing />
          {m.notifications_test()}
        </Button>
      {/if}
      <Switch aria-label={m.notifications_label()} bind:checked={() => on, turn} disabled={busy} />
    {/if}
  {/snippet}
  <p class="font-medium">{m.notifications_label()}</p>
  {#if setting.state.kind === "loading"}
    <Skeleton class="h-5 w-64" />
  {:else if setting.state.kind === "failed"}
    <FailedNote>{setting.state.message}</FailedNote>
  {:else}
    <RowNote>{available ? m.notifications_help() : m.notifications_mac_only()}</RowNote>
  {/if}
</Row>
