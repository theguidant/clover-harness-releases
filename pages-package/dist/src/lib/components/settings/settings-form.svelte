<script lang="ts">
  import Save from "@lucide/svelte/icons/save";
  import ConfirmButton from "../confirm-button.svelte";
  import FailedNote from "../failed-note.svelte";
  import Fold from "../rows/fold.svelte";
  import PageSection from "../rows/page-section.svelte";
  import { Button } from "../ui/button/index.js";
  import { Skeleton } from "../ui/skeleton/index.js";
  import { change } from "../../harness/change.js";
  import { useDashboard, useProject } from "../../harness/dashboard.svelte.js";
  import type { AnsweredQuestion } from "../../harness/types.js";
  import { useReading } from "../../harness/use-reading.svelte.js";
  import { answerOf, editing, isOpen, type Editing } from "../../rules/answers.js";
  import { isOff, type TurnedOff } from "../../rules/parts.js";
  import { setupLines } from "../../rules/setup-report.js";
  import { m } from "../../../paraglide/messages.js";
  import FeatureSwitches from "./feature-switches.svelte";
  import QuestionField from "./question-field.svelte";
  import SetupOutput from "./setup-output.svelte";

  /** What the harness does in the project, and its other setup answers behind a fold. Saving runs setup with the changed answers. */
  const { harness } = useDashboard();
  const scope = useProject();
  const settings = useReading((from, project) => from.setup.settings({ project }), { parts: ["setup"] });
  /** The answers the person changed and did not save, by question. */
  let draft = $state.raw<Readonly<Record<string, Editing>>>({});
  let saving = $state(false);
  let output = $state<string>();

  const questions = $derived(settings.value ?? []);
  const valueOf = (question: AnsweredQuestion): Editing => draft[question.name] ?? editing(question);
  const isChanged = (question: AnsweredQuestion): boolean => JSON.stringify(answerOf(question, valueOf(question))) !== JSON.stringify(question.current);
  const changed = $derived(questions.filter(isChanged));

  // What the harness does is asked with two questions: its features, and the parts inside them.
  const switches = $derived(questions.filter((question) => question.answer === "switches"));
  const partsQuestion = $derived(switches.find(({ within }) => within !== undefined));
  const featuresQuestion = $derived(switches.find(({ name }) => name === partsQuestion?.within));
  const parts = $derived(partsQuestion?.choices ?? []);
  const listIn = (question: AnsweredQuestion | undefined): string[] => {
    const value = question === undefined ? undefined : valueOf(question);
    return Array.isArray(value) ? value : [];
  };
  const off = $derived<TurnedOff>({ features: listIn(featuresQuestion), parts: listIn(partsQuestion) });
  const isUsed = ({ belongsTo }: AnsweredQuestion): boolean => !parts.some((part) => part.value === belongsTo && isOff(part, parts, off));
  const others = $derived(questions.filter((question) => question !== partsQuestion && question !== featuresQuestion && isOpen(question) && isUsed(question)));

  async function save(): Promise<void> {
    saving = true;
    const answers = Object.fromEntries(questions.map((question) => [question.name, answerOf(question, valueOf(question))]));
    const saved = await change(
      async () => {
        output = setupLines(await harness.setup.run({ project: scope.project.dir, answers, changeSettings: true }));
      },
      { done: m.settings_saved(), refused: m.setup_failed(), unanswered: m.settings_save_failed_retry() },
    );
    if (saved) {
      await settings.reread();
      draft = {};
    }
    saving = false;
  }
</script>

<PageSection title={m.settings_features()}>
  {#snippet actions()}
    {#if changed.length > 0}
      <div class="flex items-center gap-2">
        <ConfirmButton title={m.settings_save_title()} consequence={m.settings_save_consequence()} action={m.common_save()} onconfirm={() => void save()} disabled={saving}>
          <Save />
          {saving ? m.settings_saving() : m.settings_save()}
        </ConfirmButton>
        <Button size="xs" variant="ghost" disabled={saving} onclick={() => (draft = {})}>{m.settings_discard()}</Button>
      </div>
    {/if}
  {/snippet}
  {#if settings.state.kind === "loading"}<Skeleton class="h-72" />{/if}
  {#if settings.state.kind === "failed"}<FailedNote>{m.settings_read_failed({ message: settings.state.message })}</FailedNote>{/if}
  {#if featuresQuestion !== undefined && partsQuestion !== undefined}
    <FeatureSwitches
      features={featuresQuestion.choices}
      {parts}
      {off}
      disabled={saving}
      onchange={({ features, parts: partsOff }) => (draft = { ...draft, [featuresQuestion.name]: [...features], [partsQuestion.name]: [...partsOff] })}
    />
  {/if}
  {#if others.length > 0}
    <Fold label={m.settings_more()}>
      <div class="rounded-lg border bg-card px-4">
        {#each others as question (question.name)}
          <QuestionField {question} value={valueOf(question)} disabled={saving} onchange={(value) => (draft = { ...draft, [question.name]: value })} />
        {/each}
      </div>
    </Fold>
  {/if}
  {#if output !== undefined}<SetupOutput {output} />{/if}
</PageSection>
