<script lang="ts">
  import { Input } from "../ui/input/index.js";
  import { Switch } from "../ui/switch/index.js";
  import type { AnsweredQuestion } from "../../harness/types.js";
  import type { Editing } from "../../rules/answers.js";
  import { withValue } from "../../rules/parts.js";
  import { cn } from "../../utils.js";
  import { m } from "../../../paraglide/messages.js";

  const PLACEHOLDERS = { commands: m.settings_commands_placeholder, repository: m.settings_repository_placeholder, names: m.settings_names_placeholder };

  /** One setup question as a form field, holding the edited answer: what is asked on one side, the answer on the other. */
  let { question, value, disabled, onchange }: { question: AnsweredQuestion; value: Editing; disabled: boolean; onchange: (value: Editing) => void } = $props();
  const picked = $derived(Array.isArray(value) ? value : []);
  // A switch is on until the answer names it; a choice is on once the answer names it.
  const namesOff = $derived(question.answer === "switches");
</script>

<div class="grid gap-2 border-b py-4 last:border-b-0 md:grid-cols-[minmax(200px,0.8fr)_1.6fr] md:gap-6">
  <div>
    <p class="font-medium first-letter:uppercase">{question.label}</p>
    <p class="text-sm text-muted-foreground">{question.text}</p>
  </div>
  <div class="flex flex-col gap-2">
    {#if question.answer === "one"}
      <div class="grid gap-2 sm:grid-cols-3">
        {#each question.choices as choice (choice.value)}
          <label
            class={cn(
              "flex cursor-pointer flex-col gap-1 rounded-md border bg-card p-3 text-sm transition-colors has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-disabled:cursor-default",
              choice.value === "high" && "has-checked:border-sig-stop has-checked:ring-sig-stop",
            )}
          >
            <span class="flex items-center gap-2 font-medium capitalize">
              <input type="radio" name={question.name} checked={value === choice.value} {disabled} onchange={() => onchange(choice.value)} class="accent-primary" />
              {choice.value}
            </span>
            <span class="text-xs text-muted-foreground">{choice.about}</span>
          </label>
        {/each}
      </div>
    {:else if question.answer === "choices" || question.answer === "switches"}
      <div class="flex flex-col gap-1.5">
        {#each question.choices as choice (choice.value)}
          {const fixed = $derived(question.always.includes(choice.value))}
          <label class="flex items-start gap-3 rounded-md border bg-card px-3 py-2 text-sm">
            <Switch
              class="mt-0.5"
              disabled={disabled || fixed}
              bind:checked={() => fixed || picked.includes(choice.value) !== namesOff, (on) => onchange(withValue(picked, choice.value, on !== namesOff))}
            />
            <span class="min-w-0">
              <span class="font-medium">{choice.value}</span>
              {#if fixed}<span class="ml-2 text-xs text-muted-foreground">{m.settings_always_on()}</span>{/if}
              <span class="block text-xs break-words text-muted-foreground">{choice.about}</span>
            </span>
          </label>
        {/each}
      </div>
    {:else if question.answer === "count"}
      <Input type="number" min={1} value={String(value)} {disabled} oninput={({ currentTarget }) => onchange(currentTarget.value)} class="w-32 font-mono" />
    {:else if question.answer === "yes-no"}
      <label class="flex items-center gap-2 text-sm">
        <Switch {disabled} bind:checked={() => value === true, onchange} />
        {value === true ? m.settings_yes() : m.settings_no()}
      </label>
    {:else}
      <Input value={String(value)} {disabled} oninput={({ currentTarget }) => onchange(currentTarget.value)} placeholder={PLACEHOLDERS[question.answer]()} class="font-mono" />
    {/if}
  </div>
</div>
