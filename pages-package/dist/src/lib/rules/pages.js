import { m } from "../../paraglide/messages.js";
/** The pages, in the order of the menu, each with one purpose. They are the same for one project and for all. */
export const PAGES = [
    { key: "now", name: m.page_now, about: m.page_now_about },
    { key: "tasks", name: m.page_tasks, about: m.page_tasks_about },
    { key: "settings", name: m.settings_title, about: m.page_settings_about },
];
/** What a place names when the pages show every project. No folder is called this: a folder is given with its whole path. */
export const ALL_PROJECTS = "all";
/** The page of a name, such as the one an address ends in. The first page when it names none. */
export const pageNamed = (name) => PAGES.find(({ key }) => key === name)?.key ?? "now";
