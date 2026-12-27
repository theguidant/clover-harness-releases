import { m } from "../../paraglide/messages.js";
/** What a run of setup did, a line for each thing. */
export function setupLines({ changes, alsoDone, cannotExpress, notes }) {
    const lines = [...changes.map(({ path, change }) => `${change} ${path}`), ...alsoDone, ...cannotExpress, ...notes];
    return lines.length === 0 ? m.setup_no_changes() : lines.join("\n");
}
