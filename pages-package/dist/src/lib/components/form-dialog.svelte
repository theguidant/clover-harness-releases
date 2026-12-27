<script lang="ts">
  import type { Snippet } from "svelte";
  import { Button } from "./ui/button/index.js";
  import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog/index.js";
  import { keepForMessages } from "../harness/change.js";
  import { m } from "../../paraglide/messages.js";

  interface Props {
    open: boolean;
    title: string;
    description: string;
    /** The word on the button that sends it. */
    action: string;
    /** The same button while it is being sent. */
    sending?: string;
    /** Whether what was filled in can be sent. */
    ready?: boolean;
    /** Sends it, and gives whether it worked. The dialog closes when it did. */
    send: () => Promise<boolean>;
    children?: Snippet;
  }

  /** Asks for something before an action: what it is about, the fields if any, Cancel, and the action. */
  let { open = $bindable(), title, description, action, sending = action, ready = true, send, children }: Props = $props();
  let busy = $state(false);

  async function submit(): Promise<void> {
    busy = true;
    if (await send()) {
      open = false;
    }
    busy = false;
  }
</script>

<Dialog bind:open>
  <DialogContent onInteractOutside={keepForMessages}>
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
      <DialogDescription>{description}</DialogDescription>
    </DialogHeader>
    {@render children?.()}
    <DialogFooter>
      <Button variant="outline" onclick={() => (open = false)}>{m.common_cancel()}</Button>
      <Button disabled={!ready || busy} onclick={() => void submit()}>{busy ? sending : action}</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
