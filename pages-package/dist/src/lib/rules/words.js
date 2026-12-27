import { m } from "../../paraglide/messages.js";
/** The words a person reads for the harness's moments. */
const MOMENT_WORDS = {
    "session-start": m.words_moment_session_start,
    "each-prompt": m.common_message,
    "before-action": m.words_moment_before_action,
    "after-edit": m.words_moment_after_edit,
    "on-finish": m.words_moment_on_finish,
    "at-commit": m.trace_legend_commit,
    "commit-message": m.words_moment_commit_message,
    "before-done": m.words_moment_before_done,
    "at-push": m.words_moment_at_push,
    "on-build-server": m.words_moment_on_build_server,
};
export const momentWord = (moment) => MOMENT_WORDS[moment]?.() ?? moment;
/** Each result of a check run, as the harness gives it: its word, and the colour it is drawn in, a CSS colour and the class of a dot. */
export const RUN_RESULTS = {
    blocked: { get word() { return m.trace_legend_blocked(); }, color: "var(--sig-stop)", dot: "bg-sig-stop" },
    "blocked-again": { get word() { return m.words_run_blocked_again(); }, color: "var(--sig-stop)", dot: "bg-sig-stop" },
    overridden: { get word() { return m.words_run_overridden(); }, color: "var(--sig-wait)", dot: "bg-sig-wait" },
    finding: { get word() { return m.trace_legend_finding(); }, color: "var(--sig-wait)", dot: "bg-sig-wait" },
    note: { get word() { return m.trace_legend_note(); }, color: "var(--sig-idle)", dot: "bg-sig-idle" },
    passed: { get word() { return m.trace_legend_passed(); }, color: "var(--foreground)", dot: "bg-rule" },
    failed: { get word() { return m.words_run_failed(); }, color: "var(--sig-stop)", dot: "bg-sig-stop" },
};
/** How an agent got past a failing check, as the log names it. */
const LET_GO_WORDS = {
    "after-three-blocks": m.words_let_go_after_three_blocks,
    "reason-given": m.words_let_go_reason_given,
};
export const letGoWord = (letGo) => LET_GO_WORDS[letGo]?.() ?? letGo;
