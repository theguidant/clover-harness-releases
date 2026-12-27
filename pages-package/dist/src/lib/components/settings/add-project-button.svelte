<script lang="ts">
  import Plus from "@lucide/svelte/icons/plus";
  import FormDialog from "../form-dialog.svelte";
  import { Button } from "../ui/button/index.js";
  import { Input } from "../ui/input/index.js";
  import { Label } from "../ui/label/index.js";
  import { change } from "../../harness/change.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { m } from "../../../paraglide/messages.js";

  /** Puts a folder set up by an older harness on the machine's list. */
  const { harness, known } = useDashboard();
  const id = $props.id();
  let open = $state(false);
  let folder = $state("");
  const path = $derived(folder.trim());

  async function add(): Promise<boolean> {
    const added = await change(() => harness.projects.add({ folder: path }), { done: m.projects_added(), refused: m.projects_add_failed(), unanswered: m.projects_add_failed_retry() });
    if (added) {
      folder = "";
      void known.reread();
    }
    return added;
  }
</script>

<Button size="xs" variant="outline" onclick={() => (open = true)}><Plus /> {m.projects_add()}</Button>
<FormDialog bind:open title={m.projects_add()} description={m.projects_add_description()} action={m.projects_add()} sending={m.common_adding()} ready={path !== ""} send={add}>
  <div class="flex flex-col gap-2">
    <Label for={id}>{m.projects_add_folder()}</Label>
    <Input {id} bind:value={folder} placeholder={m.projects_add_placeholder()} class="font-mono" />
  </div>
</FormDialog>
