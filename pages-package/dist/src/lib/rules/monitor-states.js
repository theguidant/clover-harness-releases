import Bot from "@lucide/svelte/icons/bot";
import Circle from "@lucide/svelte/icons/circle";
import CircleAlert from "@lucide/svelte/icons/circle-alert";
import CircleCheck from "@lucide/svelte/icons/circle-check";
import CircleDashed from "@lucide/svelte/icons/circle-dashed";
import CirclePause from "@lucide/svelte/icons/circle-pause";
import CirclePlay from "@lucide/svelte/icons/circle-play";
import CircleSlash from "@lucide/svelte/icons/circle-slash";
import CircleX from "@lucide/svelte/icons/circle-x";
import ListChecks from "@lucide/svelte/icons/list-checks";
import ShieldCheck from "@lucide/svelte/icons/shield-check";
import Terminal from "@lucide/svelte/icons/terminal";
import Workflow from "@lucide/svelte/icons/workflow";
import { m } from "../../paraglide/messages.js";
/** How each state of work, and of a step, is shown. */
export const STATES = {
    running: { word: m.monitor_state_running, icon: CirclePlay, tone: "text-sig-run" },
    waiting: { word: m.derive_signal_waiting, icon: CirclePause, tone: "text-sig-wait" },
    stalled: { word: m.monitor_state_stalled, icon: CircleAlert, tone: "text-sig-stop" },
    quiet: { word: m.monitor_state_quiet, icon: CircleDashed, tone: "text-sig-wait" },
    failed: { word: m.monitor_state_failed, icon: CircleX, tone: "text-sig-stop" },
    done: { word: m.work_column_done, icon: CircleCheck, tone: "text-sig-done" },
    cancelled: { word: m.monitor_state_cancelled, icon: CircleSlash, tone: "text-muted-foreground" },
    pending: { word: m.monitor_state_pending, icon: Circle, tone: "text-muted-foreground" },
};
/** How each kind of work is shown. */
export const KINDS = {
    agent: { word: m.monitor_kind_agent, icon: Bot },
    "sub-agent": { word: m.monitor_kind_sub_agent, icon: Workflow },
    command: { word: m.monitor_kind_command, icon: Terminal },
    check: { word: m.monitor_kind_check, icon: ShieldCheck },
    work: { word: m.monitor_kind_work, icon: ListChecks },
};
