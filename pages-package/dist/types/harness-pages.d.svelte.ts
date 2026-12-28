import { type Snippet } from "svelte";
import { type HarnessFetch } from "./lib/harness/client.ts";
import type { Place } from "./lib/rules/pages.ts";
interface Props {
    /** The address of the harness's server, such as http://127.0.0.1:4747. It stays the same while the pages are shown. */
    server: string;
    /** The page to show, and the project it shows. */
    place: Place;
    /** The user went to another page or project: the app keeps the place and gives it back as `place`. */
    onplace: (place: Place) => void;
    /** How each call reaches the server, the stream of changes too. The global fetch when none is given. */
    fetch?: HarnessFetch;
    /** Whether the pages' keyboard shortcuts are on: Ctrl K or ⌘K for the search, and a page's number. On when not given. */
    shortcuts?: boolean;
    /** How often what changes by time alone is read again, the projects too, in milliseconds. 15 seconds when not given. */
    refreshMs?: number;
    /** How long to wait before a server that is gone is asked again, in milliseconds. 3 seconds when not given. */
    reconnectMs?: number;
    /** The server answers again after it was gone. It can be another version of the harness by then. */
    onreconnect?: () => void;
    /** What the app puts first in the bar at the top, such as its name. */
    brand?: Snippet;
    /** Rows the app adds to the settings of this computer, such as its theme. */
    appSettings?: Snippet;
}
declare const HarnessPages: import("svelte").Component<Props, {}, "">;
type HarnessPages = ReturnType<typeof HarnessPages>;
export default HarnessPages;
