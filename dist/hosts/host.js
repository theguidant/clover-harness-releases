/**
 * A session host: the program an agent's session runs in, such as a terminal multiplexer or Orca, when that program can
 * type into the session from outside. The harness never starts agents, so it reaches a running one only through its host.
 * A new host is its folder under hosts/ and one line in hosts/registry.ts; each host offers only the actions its program
 * can take.
 */
import { z } from "zod";
/** What a person can do to a running session through its host. */
export const HostAction = z.enum(["send", "interrupt", "stop", "show"]);
/** What showing a session brings forward: the session itself, or only the workspace it is in. */
export const HostOpens = z.enum(["session", "workspace"]);
/** The keys a host types to interrupt or end an agent. */
export const ESCAPE = "\u001b";
const CTRL_C = "\u0003";
/** Ctrl-C three times: twice ends an idle Claude Code, but only interrupts a busy one (seen 2026-12-21, Claude Code 2.1.353). */
export const STOP_KEYS = CTRL_C.repeat(3);
/** A value the address was made with; every address holds the keys its host's addressIn wrote. */
export function part(address, key) {
    const value = address[key];
    if (value === undefined) {
        throw new Error(`The session's host address has no ${key}. Start a new session to record it again.`);
    }
    return value;
}
/** The host a session runs in, from the environment of its agent, with its address there. */
export function hostIn(env, hosts) {
    for (const host of hosts) {
        const address = host.addressIn(env);
        if (address !== undefined) {
            return { id: host.id, address };
        }
    }
    return undefined;
}
/** The actions a host can take, in a fixed order. */
export function actionsOf(host) {
    return ["send", "interrupt", "stop", "show"].filter((action) => host[action] !== undefined);
}
export function hostById(id, hosts) {
    const host = hosts.find((known) => known.id === id);
    if (host === undefined) {
        throw new Error(`The harness knows no session host "${id}". It knows: ${hosts.map((known) => known.id).join(", ")}.`);
    }
    return host;
}
/** The commands for one action on a session, or a plain refusal when its host can't take that action. */
export function commandsFor(host, action, address, text, place) {
    switch (action) {
        case "send":
            if (host.send === undefined || text === undefined) {
                break;
            }
            return host.send(address, text);
        case "interrupt":
            if (host.interrupt === undefined) {
                break;
            }
            return host.interrupt(address);
        case "stop":
            if (host.stop === undefined) {
                break;
            }
            return host.stop(address);
        case "show":
            if (host.show === undefined) {
                break;
            }
            return host.show(address, place);
    }
    throw new Error(`${host.label} can't ${action} a session from outside.`);
}
