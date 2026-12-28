import { PAGES } from "./pages.js";
/**
 * The shortcut a key press is: Ctrl K or ⌘K opens the search, and a page's number shows that page. None when the app that
 * shows the pages turned the shortcuts off, as one with shortcuts of its own does.
 */
export function shortcutOf({ key, meta, ctrl, alt, typing }, on = true) {
    if (!on) {
        return null;
    }
    if (key.toLowerCase() === "k" && (meta || ctrl)) {
        return { kind: "search" };
    }
    const page = PAGES[Number(key) - 1];
    return page === undefined || typing || meta || ctrl || alt ? null : { kind: "page", page: page.key };
}
