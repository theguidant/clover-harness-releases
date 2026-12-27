<script lang="ts">
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import { Button } from "../ui/button/index.js";
  import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible/index.js";
  import { Switch } from "../ui/switch/index.js";
  import type { PartSwitch } from "../../harness/types.js";
  import { isOff, missingFor, withValue, type TurnedOff } from "../../rules/parts.js";
  import { m } from "../../../paraglide/messages.js";

  interface Props {
    features: readonly PartSwitch[];
    parts: readonly PartSwitch[];
    off: TurnedOff;
    disabled: boolean;
    onchange: (off: TurnedOff) => void;
  }

  /** What the harness does in the project: a switch for each feature, which opens to one for each of its parts. */
  let { features, parts, off, disabled, onchange }: Props = $props();
  const always = $derived(parts.filter(({ partOf }) => partOf === undefined));
</script>

<!-- One part of a feature: its switch, and what turned it off when that was not the switch. -->
{#snippet partRow(part: PartSwitch)}
  {const missing = $derived(missingFor(part, parts, off))}
  {const featureOff = $derived(part.partOf !== undefined && off.features.includes(part.partOf))}
  <label class="flex items-start gap-3 px-3 py-2 text-sm">
    <Switch
      class="mt-0.5"
      disabled={disabled || featureOff || missing !== undefined}
      bind:checked={() => !isOff(part, parts, off), (on) => onchange({ ...off, parts: withValue(off.parts, part.value, !on) })}
    />
    <span class="min-w-0">
      <span class="font-medium">{part.label}</span>
      {#if !featureOff && missing !== undefined}<span class="block text-xs font-medium text-muted-foreground">{m.settings_part_requires({ part: missing.label })}</span>{/if}
      <span class="block text-xs break-words text-muted-foreground">{part.about}</span>
    </span>
  </label>
{/snippet}

<div class="flex flex-col gap-1.5">
  {#each features as feature (feature.value)}
    {const own = $derived(parts.filter(({ partOf }) => partOf === feature.value))}
    <Collapsible class="rounded-md border bg-card">
      <div class="flex items-start gap-3 px-3 py-2">
        <label class="flex min-w-0 flex-1 items-start gap-3 text-sm">
          <Switch class="mt-0.5" {disabled} bind:checked={() => !off.features.includes(feature.value), (on) => onchange({ ...off, features: withValue(off.features, feature.value, !on) })} />
          <span class="min-w-0">
            <span class="font-medium">{feature.label}</span>
            <span class="block text-xs break-words text-muted-foreground">{feature.about}</span>
          </span>
        </label>
        <CollapsibleTrigger>
          {#snippet child({ props })}
            <Button {...props} size="sm" variant="ghost" class="group shrink-0 text-muted-foreground" aria-label={m.settings_feature_parts({ feature: feature.label })}>
              <span class="tabular">{m.settings_parts_on({ on: own.filter((part) => !isOff(part, parts, off)).length, all: own.length })}</span>
              <ChevronDown class="transition-transform group-data-[state=open]:rotate-180" />
            </Button>
          {/snippet}
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent class="border-t pl-6">
        {#each own as part (part.value)}{@render partRow(part)}{/each}
      </CollapsibleContent>
    </Collapsible>
  {/each}
  {#if always.length > 0}<p class="text-xs text-muted-foreground">{m.settings_always_on_parts({ parts: always.map(({ label }) => label).join(", ") })}</p>{/if}
</div>
