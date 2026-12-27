import { ORPCError } from "@orpc/server";
import { z } from "zod";
import { versionOf } from "../lock/lock.js";
import { knownProjects } from "../projects/projects.js";
/** The names this machine answers to. A request for any other name reached it through a name someone else gave it. */
const LOCAL_NAMES = ["localhost", "127.0.0.1", "[::1]"];
/**
 * Who sent a request: the check of the Origin and Host headers OWASP describes against requests from other sites. A
 * browser names the origin of the page on every change; a read of the same site names none.
 */
export function senderOf({ headers: { origin, host } }) {
    const named = host?.replace(/:\d+$/, "");
    if (named === undefined || !LOCAL_NAMES.includes(named)) {
        return "other-page";
    }
    if (origin === undefined) {
        return "program";
    }
    return origin === `http://${host ?? ""}` ? "own-page" : "other-page";
}
const NamesProject = z.object({ project: z.string() });
/** The project a call names in its input. Nothing for a call that is about this machine. */
export function projectIn(input) {
    return NamesProject.safeParse(input).data?.project;
}
/** Refuses a project that is not on this machine's list, so a call reaches no other folder. */
export function onTheList(project, { sharedDir }) {
    if (!knownProjects(sharedDir).some(({ dir, present }) => present && dir === project)) {
        throw new ORPCError("NOT_FOUND", { message: `${project} is not a project on this machine's list. Set the harness up in it first.` });
    }
}
/** The version a project is set up with, when it is another than this one. */
export function otherVersionOf(project, { version }) {
    const set = versionOf(project);
    return set === version ? undefined : set;
}
