import { untrack } from "svelte";
import { useDashboard, useProject } from "./dashboard.svelte.js";
import { Reading } from "./reading.svelte.js";
/** Reads now, and again whenever the project at a folder changed in one of the parts, for as long as the component around it is shown. */
export function followProject(reading, dir, { parts, everyMs }) {
    const dashboard = useDashboard();
    $effect(() => {
        const followed = dir();
        const reread = () => void untrack(() => reading.reread());
        reread();
        const stop = dashboard.onChange((project, changed) => {
            if (project === followed && parts.some((part) => changed.includes(part))) {
                reread();
            }
        });
        const timer = everyMs === undefined ? undefined : setInterval(reread, everyMs);
        return () => {
            stop();
            clearInterval(timer);
        };
    });
}
/** A read of the project in scope that only one part of the page needs, for as long as that part is shown. */
export function useReading(read, { restMs, ...following }) {
    const { harness } = useDashboard();
    const scope = useProject();
    const reading = new Reading(() => read(harness, scope.project.dir), restMs);
    followProject(reading, () => scope.project.dir, following);
    return reading;
}
