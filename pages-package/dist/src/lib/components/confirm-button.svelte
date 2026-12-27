<script lang="ts">
  import type { ComponentProps, Snippet } from "svelte";
  import { Button } from "./ui/button/index.js";
  import ConfirmDialog from "./confirm-dialog.svelte";

  interface Props extends Omit<ComponentProps<typeof ConfirmDialog>, "open"> {
    disabled?: boolean;
    variant?: ComponentProps<typeof Button>["variant"];
    children: Snippet;
  }

  /** A button that asks before it acts. */
  let { disabled = false, variant = "default", children, ...question }: Props = $props();
  let open = $state(false);
</script>

<Button size="xs" {variant} {disabled} onclick={() => (open = true)}>{@render children()}</Button>
<ConfirmDialog bind:open {...question} />
