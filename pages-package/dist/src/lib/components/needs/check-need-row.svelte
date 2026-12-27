<script lang="ts">
  import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
  import Row from "../rows/row.svelte";
  import RowNote from "../rows/row-note.svelte";
  import RowTitle from "../rows/row-title.svelte";
  import { Button } from "../ui/button/index.js";
  import { useProject } from "../../harness/dashboard.svelte.js";
  import type { CheckInfo } from "../../harness/types.js";
  import { CHECK_STATUS } from "../../rules/derive.js";
  import { m } from "../../../paraglide/messages.js";
  import Kind from "./kind.svelte";

  let { check }: { check: CheckInfo } = $props();
  const { open } = useProject();
  const show = (): void => open({ kind: "check", id: check.name });
</script>

<Row edge="stop">
  {#snippet actions()}<Button size="xs" variant="outline" onclick={show}>{m.common_open()} <ArrowUpRight /></Button>{/snippet}
  <Kind kind={m.common_check()} />
  <RowTitle onopen={show}>{m.derive_check_title({ name: check.name, status: CHECK_STATUS[check.status].word })}</RowTitle>
  <RowNote>{m.derive_check_detail()}</RowNote>
</Row>
