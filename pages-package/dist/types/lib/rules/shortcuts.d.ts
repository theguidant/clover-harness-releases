import { type PageKey } from "./pages.ts";
/** A key press, as the shortcuts read it: the key, the modifier keys held, and whether it goes into a field that takes text. */
interface Press {
    key: string;
    meta: boolean;
    ctrl: boolean;
    alt: boolean;
    typing: boolean;
}
/** What a shortcut does: open the search, or show a page. */
type Shortcut = {
    kind: "search";
} | {
    kind: "page";
    page: PageKey;
};
/**
 * The shortcut a key press is: Ctrl K or ⌘K opens the search, and a page's number shows that page. None when the app that
 * shows the pages turned the shortcuts off, as one with shortcuts of its own does.
 */
export declare function shortcutOf({ key, meta, ctrl, alt, typing }: Press, on?: boolean): Shortcut | null;
export {};
