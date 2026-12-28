import { type PageKey, type Place } from "../rules/pages.ts";
import type { Inspected, Target } from "../rules/targets.ts";
import { Marking } from "./marking.svelte.ts";
import type { Harness } from "./client.ts";
import { Project } from "./project.svelte.ts";
import { Reading } from "./reading.svelte.ts";
import type { ChangedPart } from "./types.ts";
/** How often what changes by time alone is read again, such as work that gave no sign of life for long, unless the app chose. */
export declare const REFRESH_MS = 15000;
/** How long to wait before the server is asked again to tell of changes, unless the app chose. */
export declare const RECONNECT_MS = 3000;
/** The host's side of the pages: what they show, and what to do when the user goes elsewhere or the server is back. */
export interface Host {
    readonly place: Place;
    readonly onPlace: (place: Place) => void;
    readonly onReconnect: () => void;
    /** How often what changes by time alone is read again, the projects too, in milliseconds. */
    readonly refreshMs: number;
    /** How long to wait before a server that is gone is asked again, in milliseconds. */
    readonly reconnectMs: number;
}
type Listener = (project: string, parts: readonly ChangedPart[]) => void;
/** All that the pages share: the projects shown and their records, the page, and the side panel. */
export declare class Dashboard {
    #private;
    readonly harness: Harness;
    /** Every project on this computer. */
    readonly known: Reading<Awaited<ReturnType<Harness["projects"]["list"]>>>;
    readonly marking: Marking;
    /** What the time is, for words such as "5 minutes ago". */
    now: number;
    /** Whether the server tells of changes. Nothing until it first answered. */
    connected: boolean | undefined;
    /** What the side panel showed, oldest first: the last is on screen, the one before it is where Back goes. */
    trail: readonly Inspected[];
    constructor(harness: Harness, host: Host);
    get page(): PageKey;
    /** The folder of the project the pages show, or `ALL_PROJECTS`. */
    get chosen(): string;
    readonly showsAll: boolean;
    /** The projects whose folder is there. */
    readonly present: {
        dir: string;
        name: string;
        setUp: string;
        present: boolean;
        version: string | null;
    }[];
    /** The projects the pages show. */
    readonly projects: Project[];
    /** Goes to another page, project or both, through the app that shows the pages. */
    go(to: Partial<Place>): void;
    /** The name of a project where the pages show several. With one chosen it is said once, at the top. */
    placeOf({ name }: {
        name: string;
    }): string | null;
    /** Opens something of a project in the side panel. */
    inspect(project: Project, target: Target): void;
    back(): void;
    /** Reads the projects chosen that were not shown before. */
    open(): void;
    /** Hands a listener every change the server tells of. Gives a way to stop. */
    onChange(listener: Listener): () => void;
    /** Keeps everything up to date by the clock, for as long as the pages are shown. */
    followTime(): () => void;
    /** Listens to the server for changes, and again after it was gone. */
    followChanges(): () => void;
}
/** The pages' shared state, for everything inside them. */
export declare const [useDashboard, provideDashboard]: [() => Dashboard, (context: Dashboard) => Dashboard, () => boolean];
/** The project a part of the page is about. A page can show several, so each item names its own. */
declare const [projectInScope, provideProject]: [() => () => Project, (context: () => Project) => () => Project, () => boolean];
export { provideProject };
/** The project everything around is about, and a way to open something of it in the side panel. */
export declare function useProject(): {
    readonly project: Project;
    open: (target: Target) => void;
};
