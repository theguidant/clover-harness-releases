import { needsOf } from "clover-harness/needs";
import { m } from "../../paraglide/messages.js";
import { sessionsOf } from "../rules/derive.js";
import { cardsOf } from "../rules/monitor.js";
import { Reading } from "./reading.svelte.js";
/** How long the check log rests between two reads. It is large, and an agent at work adds to it with every step. */
const CHECKS_REST_MS = 5000;
/** Everything the pages show of one project, each record read again when the harness tells that its part changed. */
export class Project {
    dir;
    name;
    #harness;
    /** Every record of the project, with the parts whose change it shows and the words for when it can't be read. */
    #records = [];
    #work = this.#record(["work"], () => this.#harness.work.read({ project: this.dir }), (said) => m.server_read_failed_work_state({ said }));
    #proposals = this.#record(["work"], () => this.#harness.rules.proposals({ project: this.dir }), (reason) => m.brief_proposals_failed({ reason }));
    #runs = this.#record(["checks"], () => this.#harness.checks.runs({ project: this.dir }), (said) => m.server_read_failed_check_log({ said }), CHECKS_REST_MS);
    #checks = this.#record(["checks", "work", "setup"], () => this.#harness.checks.report({ project: this.dir }), (said) => m.server_read_failed_checks({ said }), CHECKS_REST_MS);
    #checksChange = this.#record(["setup", "activity"], () => this.#harness.checks.change({ project: this.dir }), (said) => m.server_read_failed_checks_change({ said }));
    #commits = this.#record(["commits"], () => this.#harness.commits.list({ project: this.dir }), (said) => m.server_read_failed_commits({ said }));
    #rules = this.#record(["setup"], () => this.#harness.rules.text({ project: this.dir }), (said) => m.server_read_failed_rules({ said }));
    #sessions = this.#record(["activity"], () => this.#harness.sessions.list({ project: this.dir }), (said) => m.server_read_failed_sessions({ said }));
    #monitor = this.#record(["activity"], () => this.#harness.progress.list({ project: this.dir }), (message) => m.monitor_load_failed({ message }));
    constructor(harness, { dir, name }) {
        this.#harness = harness;
        this.dir = dir;
        this.name = name;
    }
    #record(parts, read, failed, restMs = 0) {
        const reading = new Reading(read, restMs);
        this.#records.push({ reading, parts, failed });
        return reading;
    }
    /** Whether every record was asked for once. Before that, an empty list may only mean it is not read yet. */
    loaded = $derived.by(() => this.#records.every(({ reading }) => reading.state.kind !== "loading"));
    /** What could not be read, in words. */
    problems = $derived.by(() => this.#records.flatMap(({ reading: { state }, failed }) => (state.kind === "failed" ? [failed(state.message)] : [])));
    data = $derived.by(() => {
        const work = this.#work.value;
        const tasks = work?.tasks ?? [];
        return {
            budgets: this.#checks.value?.budgets ?? {},
            events: this.#runs.value ?? [],
            checks: this.#checks.value?.checks ?? [],
            tasks,
            decisions: work?.decisions ?? [],
            currentDocs: work?.documents ?? [],
            questions: work?.questions ?? [],
            taskQuestions: work?.taskQuestions ?? [],
            userTasks: tasks.filter(({ id }) => work?.userTasks?.includes(id)),
            proposals: this.#proposals.value ?? [],
            checksChange: this.#checksChange.value ?? null,
            corrections: work?.corrections ?? [],
            commits: this.#commits.value ?? [],
            sessions: this.#sessions.value ?? [],
            rules: this.#rules.value?.text ?? null,
        };
    });
    /** Its chats, worked out from the records. */
    sessions = $derived(sessionsOf(this.data));
    /** The work on the monitor. */
    cards = $derived(cardsOf(this, this.#monitor.value ?? [], false));
    /** The same with what was dismissed. */
    everything = $derived(cardsOf(this, this.#monitor.value ?? [], true));
    /** What waits for the user in it. */
    needs = $derived.by(() => needsOf({ ...this.data, works: this.#monitor.value ?? [], sessions: this.sessions.map(({ view }) => view) }));
    /** Reads again what shows one of the parts, or everything. */
    reread(parts) {
        for (const { reading, parts: shows } of this.#records) {
            if (parts === undefined || shows.some((part) => parts.includes(part))) {
                void reading.reread();
            }
        }
    }
}
