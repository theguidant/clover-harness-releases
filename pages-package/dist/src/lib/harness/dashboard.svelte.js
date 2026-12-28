import { createContext } from "svelte";
import { SvelteMap } from "svelte/reactivity";
import { ALL_PROJECTS } from "../rules/pages.js";
import { Marking } from "./marking.svelte.js";
import { Project } from "./project.svelte.js";
import { Reading } from "./reading.svelte.js";
/** How often what changes by time alone is read again, such as work that gave no sign of life for long, unless the app chose. */
export const REFRESH_MS = 15_000;
/** How long to wait before the server is asked again to tell of changes, unless the app chose. */
export const RECONNECT_MS = 3000;
/** All that the pages share: the projects shown and their records, the page, and the side panel. */
export class Dashboard {
    harness;
    #host;
    /** Every project on this computer. */
    known;
    /** The projects that were shown so far, by their folder. What was read of one is kept while another is shown. */
    #opened = new SvelteMap();
    #listeners = [];
    marking = new Marking(this);
    /** What the time is, for words such as "5 minutes ago". */
    now = $state(Date.now());
    /** Whether the server tells of changes. Nothing until it first answered. */
    connected = $state();
    /** What the side panel showed, oldest first: the last is on screen, the one before it is where Back goes. */
    trail = $state.raw([]);
    constructor(harness, host) {
        this.harness = harness;
        this.#host = host;
        this.known = new Reading(() => harness.projects.list());
    }
    get page() {
        return this.#host.place.page;
    }
    /** The folder of the project the pages show, or `ALL_PROJECTS`. */
    get chosen() {
        return this.#host.place.project;
    }
    showsAll = $derived.by(() => this.chosen === ALL_PROJECTS);
    /** The projects whose folder is there. */
    present = $derived.by(() => (this.known.value ?? []).filter(({ present }) => present));
    /** The projects the pages show. */
    projects = $derived.by(() => this.present.flatMap(({ dir }) => (this.showsAll || dir === this.chosen ? (this.#opened.get(dir) ?? []) : [])));
    /** Goes to another page, project or both, through the app that shows the pages. */
    go(to) {
        this.trail = [];
        this.#host.onPlace({ page: this.page, project: this.chosen, ...to });
    }
    /** The name of a project where the pages show several. With one chosen it is said once, at the top. */
    placeOf({ name }) {
        return this.showsAll ? name : null;
    }
    /** Opens something of a project in the side panel. */
    inspect(project, target) {
        const same = (shown) => shown.project === project && shown.target.kind === target.kind && shown.target.id === target.id;
        this.trail = [...this.trail.filter((shown) => !same(shown)), { project, target }];
    }
    back() {
        this.trail = this.trail.slice(0, -1);
    }
    /** Reads the projects chosen that were not shown before. */
    open() {
        for (const known of this.present) {
            if ((this.showsAll || known.dir === this.chosen) && !this.#opened.has(known.dir)) {
                const project = new Project(this.harness, known);
                this.#opened.set(known.dir, project);
                project.reread();
            }
        }
    }
    /** Hands a listener every change the server tells of. Gives a way to stop. */
    onChange(listener) {
        this.#listeners = [...this.#listeners, listener];
        return () => {
            this.#listeners = this.#listeners.filter((other) => other !== listener);
        };
    }
    /** Reads again what changes by time alone. A page nobody looks at waits until it is seen. */
    #tick() {
        if (document.visibilityState === "hidden") {
            return;
        }
        this.now = Date.now();
        void this.known.reread();
        for (const project of this.projects) {
            project.reread(["activity"]);
        }
    }
    /** Keeps everything up to date by the clock, for as long as the pages are shown. */
    followTime() {
        const tick = () => this.#tick();
        void this.known.reread();
        const timer = setInterval(tick, this.#host.refreshMs);
        document.addEventListener("visibilitychange", tick);
        return () => {
            clearInterval(timer);
            document.removeEventListener("visibilitychange", tick);
        };
    }
    /** Listens to the server for changes, and again after it was gone. */
    followChanges() {
        const stop = new AbortController();
        void this.#listen(stop.signal);
        return () => stop.abort();
    }
    async #listen(signal) {
        const isOver = () => signal.aborted;
        while (!isOver()) {
            try {
                const changes = await this.harness.changes.watch(undefined, { signal });
                if (this.connected === false) {
                    // What changed while the server was gone was told to nobody.
                    this.#opened.forEach((project) => project.reread());
                    this.#host.onReconnect();
                }
                this.connected = true;
                for await (const { project, parts } of changes) {
                    this.now = Date.now();
                    this.#opened.get(project)?.reread(parts);
                    this.#listeners.forEach((listener) => listener(project, parts));
                }
            }
            catch {
                // The server stopped or was never there: the page says so, and it is asked again below.
            }
            if (!isOver()) {
                this.connected = false;
                await new Promise((waited) => setTimeout(waited, this.#host.reconnectMs));
            }
        }
    }
}
/** The pages' shared state, for everything inside them. */
export const [useDashboard, provideDashboard] = createContext();
/** The project a part of the page is about. A page can show several, so each item names its own. */
const [projectInScope, provideProject] = createContext();
export { provideProject };
/** The project everything around is about, and a way to open something of it in the side panel. */
export function useProject() {
    const dashboard = useDashboard();
    const current = projectInScope();
    return {
        get project() {
            return current();
        },
        open: (target) => dashboard.inspect(current(), target),
    };
}
