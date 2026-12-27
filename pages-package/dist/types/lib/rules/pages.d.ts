import { m } from "../../paraglide/messages.js";
/** The pages, in the order of the menu, each with one purpose. They are the same for one project and for all. */
export declare const PAGES: readonly [{
    readonly key: "now";
    readonly name: ((inputs?: m.Page_NowInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/page_now.js").LocalizedString) & import("../../paraglide/runtime").MessageMetadata<m.Page_NowInputs, {
        locale?: "en";
    }, {}>;
    readonly about: ((inputs?: m.Page_Now_AboutInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/page_now_about.js").LocalizedString) & import("../../paraglide/runtime").MessageMetadata<m.Page_Now_AboutInputs, {
        locale?: "en";
    }, {}>;
}, {
    readonly key: "tasks";
    readonly name: ((inputs?: m.Page_TasksInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/page_tasks.js").LocalizedString) & import("../../paraglide/runtime").MessageMetadata<m.Page_TasksInputs, {
        locale?: "en";
    }, {}>;
    readonly about: ((inputs?: m.Page_Tasks_AboutInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/page_tasks_about.js").LocalizedString) & import("../../paraglide/runtime").MessageMetadata<m.Page_Tasks_AboutInputs, {
        locale?: "en";
    }, {}>;
}, {
    readonly key: "settings";
    readonly name: ((inputs?: m.Settings_TitleInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/settings_title.js").LocalizedString) & import("../../paraglide/runtime").MessageMetadata<m.Settings_TitleInputs, {
        locale?: "en";
    }, {}>;
    readonly about: ((inputs?: m.Page_Settings_AboutInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/page_settings_about.js").LocalizedString) & import("../../paraglide/runtime").MessageMetadata<m.Page_Settings_AboutInputs, {
        locale?: "en";
    }, {}>;
}];
export type PageKey = (typeof PAGES)[number]["key"];
/** What a place names when the pages show every project. No folder is called this: a folder is given with its whole path. */
export declare const ALL_PROJECTS = "all";
/** Where the user is: the page, and the folder of the project it shows or `ALL_PROJECTS`. */
export interface Place {
    page: PageKey;
    project: string;
}
/** The page of a name, such as the one an address ends in. The first page when it names none. */
export declare const pageNamed: (name: string) => PageKey;
