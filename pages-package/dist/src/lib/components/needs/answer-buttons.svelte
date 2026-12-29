<script lang="ts" module>
  import type { Harness } from "../../harness/client.js";

  /** One answer the owner can give: how it is sent, its button, and the words once it is saved. */
  export interface Choice {
    label: string;
    /** The button while the answer is being saved. */
    sending: string;
    done: string;
    send: (harness: Harness, project: string) => Promise<unknown>;
  }
</script>

<script lang="ts">
  import { Button } from "../ui/button/index.js";
  import { Answering } from "../../harness/answering.svelte.js";

  /** The answers to something that waits for the owner, the first one the one it asks for. They stay off once one is given. */
  let { choices }: { choices: readonly [Choice, ...Choice[]] } = $props();
  const answering = new Answering();
</script>

{#each choices as { label, sending, done, send }, place (label)}
  <Button size="xs" variant={place === 0 ? "default" : "outline"} disabled={answering.given !== undefined} onclick={() => void answering.give(label, send, { done })}>
    {answering.given === label ? sending : label}
  </Button>
{/each}
