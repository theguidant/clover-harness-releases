<script lang="ts">
  import FormDialog from "./form-dialog.svelte";

  /** Asks before an action: the question, its consequence, and the action again on the confirm button. */
  let { open = $bindable(), title, consequence, action, onconfirm }: { open: boolean; title: string; consequence: string; action: string; onconfirm: () => void } = $props();

  function confirm(): Promise<boolean> {
    onconfirm();
    return Promise.resolve(true);
  }
</script>

<FormDialog bind:open {title} description={consequence} {action} send={confirm} />
