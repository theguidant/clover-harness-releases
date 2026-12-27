<script lang="ts">
  import CircleArrowUp from "@lucide/svelte/icons/circle-arrow-up";
  import FolderX from "@lucide/svelte/icons/folder-x";
  import RefreshCw from "@lucide/svelte/icons/refresh-cw";
  import Wrench from "@lucide/svelte/icons/wrench";
  import { toast } from "svelte-sonner";
  import ConfirmButton from "../confirm-button.svelte";
  import FailedNote from "../failed-note.svelte";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { Button } from "../ui/button/index.js";
  import { Skeleton } from "../ui/skeleton/index.js";
  import { changeFailed } from "../../harness/change.js";
  import { useDashboard } from "../../harness/dashboard.svelte.js";
  import { Reading } from "../../harness/reading.svelte.js";
  import type { KnownProject, NewestRelease } from "../../harness/types.js";
  import { followProject } from "../../harness/use-reading.svelte.js";
  import { setupLines } from "../../rules/setup-report.js";
  import { cn } from "../../utils.js";
  import { m } from "../../../paraglide/messages.js";
  import SetupModePart from "./setup-mode-part.svelte";
  import SetupOutput from "./setup-output.svelte";

  /** One project of this computer whose folder is there: whether its setup is right, the harness version it runs, and a way to put it right. Its name shows that project alone. */
  let { project, release }: { project: KnownProject; release: NewestRelease | undefined } = $props();
  const dashboard = useDashboard();
  const { harness } = dashboard;
  const verified = new Reading(() => harness.setup.verify({ project: project.dir }));
  const setupMode = new Reading(() => harness.setupMode.show({ project: project.dir }));
  followProject(verified, () => project.dir, { parts: ["setup"] });
  followProject(setupMode, () => project.dir, { parts: ["setup"] });

  let checking = $state(false);
  let running = $state<"repair" | "update">();
  let output = $state<string>();
  const problems = $derived(verified.value?.problems ?? []);
  const newer = $derived(project.version === null || release?.newest === project.version ? undefined : (release?.newest ?? undefined));
  const health = $derived(problems.length === 0 ? m.common_no_problems() : problems.length === 1 ? m.setup_problems_one() : m.setup_problems_many({ count: problems.length }));

  async function check(): Promise<void> {
    checking = true;
    await Promise.all([verified.reread(), setupMode.reread(), dashboard.known.reread()]);
    checking = false;
  }

  /** Runs something that changes the project's setup, shows what it printed, and checks the setup again. */
  async function run(which: "repair" | "update", send: () => Promise<string>, words: { done: string; refused: string }): Promise<void> {
    running = which;
    try {
      output = await send();
      toast.success(words.done);
    } catch (error: unknown) {
      changeFailed(error, { refused: words.refused, unanswered: m.setup_run_failed_retry() });
    }
    await check();
    running = undefined;
  }
  const repair = (): void => void run("repair", async () => setupLines(await harness.setup.run({ project: project.dir })), { done: m.setup_complete(), refused: m.setup_failed() });
  const update = (): void => void run("update", () => harness.projects.update({ project: project.dir }), { done: m.setup_updated(), refused: m.setup_update_failed() });
</script>

{#if project.present}
  <Row>
    {#snippet actions()}
      {#if problems.length > 0}
        <ConfirmButton title={m.setup_repair_title()} consequence={m.setup_repair_consequence()} action={m.setup_repair()} onconfirm={repair} disabled={running !== undefined}>
          <Wrench />
          {running === "repair" ? m.setup_repairing() : m.setup_repair()}
        </ConfirmButton>
      {/if}
      {#if newer !== undefined}
        <ConfirmButton
          title={m.setup_update_title({ project: project.name, version: newer })}
          consequence={m.setup_update_consequence()}
          action={m.setup_update()}
          onconfirm={update}
          disabled={running !== undefined}
        >
          <CircleArrowUp />
          {running === "update" ? m.setup_updating() : m.setup_update_to({ version: newer })}
        </ConfirmButton>
      {/if}
      <Button size="xs" variant="outline" onclick={() => void check()} disabled={checking || running !== undefined}><RefreshCw class={cn(checking && "animate-spin")} /> {m.common_check_again()}</Button>
    {/snippet}
    <div title={project.dir}><RowTitle onopen={() => dashboard.go({ project: project.dir })}>{project.name}</RowTitle></div>
    {#if verified.state.kind === "loading"}
      <Skeleton class="mt-1 h-5 w-48" />
    {:else if verified.state.kind === "failed"}
      <RowNote>{m.projects_health({ health: verified.state.message, version: project.version ?? m.common_not_set_up() })}</RowNote>
    {:else}
      <RowNote>
        <span class={cn(problems.length > 0 && "font-medium text-sig-stop")}>{m.projects_health({ health, version: project.version ?? m.common_not_set_up() })}</span>
        {#if release !== undefined && release.problem !== null}{m.setup_update_failed_lookup()}{/if}
      </RowNote>
    {/if}
    {#if problems.length > 0}
      <ul class="mt-1 flex list-disc flex-col gap-1 pl-5 text-sm">
        {#each problems as problem (problem)}<li>{problem}</li>{/each}
      </ul>
    {/if}
    {#if setupMode.value?.since !== undefined}<SetupModePart {...setupMode.value} since={setupMode.value.since} />{/if}
    {#if setupMode.state.kind === "failed" && verified.state.kind === "ready"}<FailedNote>{setupMode.state.message}</FailedNote>{/if}
    {#if output !== undefined}<SetupOutput {output} />{/if}
  </Row>
{:else}
  <Row>
    <p class="font-medium">{project.name}</p>
    <RowNote class="flex items-center gap-1.5 text-sig-stop"><FolderX class="size-4" /> {m.projects_folder_missing()}</RowNote>
  </Row>
{/if}
