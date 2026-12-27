import { unknownWork } from "./details.js";
import { monitored } from "./monitor.js";
import { keep } from "./store.js";
/**
 * Takes work off the monitor, or brings it back. Its lines stay where they are, and work that goes on after it was
 * dismissed shows again by itself. Work an agent named counts as cancelled while it is dismissed, when it was open. A chat,
 * a sub-agent and a command are over when they end, whatever anyone says, so those can't be dismissed before.
 */
export function dismiss(projectDir, ids, undo, wiring, now) {
    const known = new Map(monitored(projectDir, wiring, now).map((one) => [one.id, one]));
    const chosen = ids.map((id) => {
        const one = known.get(id);
        if (one === undefined) {
            throw unknownWork(id);
        }
        if (one.ended === null && one.kind !== "work" && !undo) {
            throw new Error(`${one.title} is not over, so it can't be dismissed.`);
        }
        return one;
    });
    const time = new Date(now).toISOString();
    for (const { id, session } of chosen) {
        keep(projectDir, session, [{ what: undo ? "restored" : "dismissed", id, time }]);
    }
    return `${undo ? "Brought back" : "Dismissed"} ${String(chosen.length)} ${chosen.length === 1 ? "piece" : "pieces"} of work.`;
}
