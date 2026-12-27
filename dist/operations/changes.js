import { eventIterator } from "@orpc/server";
import { Changed, changesIn } from "../changes/watch.js";
import { knownProjects } from "../projects/projects.js";
import { reading } from "./context.js";
export const changeOperations = {
    watch: reading
        .output(eventIterator(Changed))
        .meta({ description: "Tell, until the caller stops listening, which project on this machine changed and which parts of it, as server-sent events" })
        .handler(({ context: { harness, wiring }, signal }) => {
        const present = knownProjects(harness.sharedDir).filter((project) => project.present);
        return changesIn(present.map(({ dir }) => dir), wiring, signal);
    }),
};
