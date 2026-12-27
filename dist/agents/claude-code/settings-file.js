import * as z from "zod";
import { fitTo, parseJson, toJsonText } from "../../files/json.js";
import { isHarnessHook } from "../../invocation/invocation.js";
import { FORK_RULE, ID, NESTING_SWITCH, SETTINGS_FILE } from "./native.js";
/**
 * Claude Code's settings file of a project, which the harness shares with the project: how the harness's part is found
 * in it, and how the file reads with that part as it must be and the project's own content as it is.
 */
/** Where Claude Code keeps its hooks inside the settings file, and the hooks inside a group. */
export const HOOKS_KEY = "hooks";
/** Any JSON object. Read this way, its keys stay in the order the project wrote them. */
const Json = z.record(z.string(), z.unknown());
/** Claude Code's hooks: for each hook name, groups that each hold a list of hooks. */
const Groups = z.record(z.string(), z.array(Json));
const Handlers = z.array(z.unknown()).optional();
const Handler = z.looseObject({ command: z.string().optional() });
const ENV_KEY = "env";
const PERMISSIONS_KEY = "permissions";
const Env = z.record(z.string(), z.unknown()).optional();
const Permissions = z.looseObject({ deny: z.array(z.unknown()).optional() }).optional();
/** Where the fork rule shows in the harness's part, next to its hooks. No hook has this name. */
const DENY_PART = "permissions.deny";
function envIn(top) {
    return fitTo(top[ENV_KEY], Env, `its "${ENV_KEY}" part`);
}
function permissionsIn(top) {
    return fitTo(top[PERMISSIONS_KEY], Permissions, `its "${PERMISSIONS_KEY}" part`);
}
/** The harness's switches as the file's env holds them: any value while an item asks for the switch, only the harness's own otherwise. */
function switchesIn(top, guards) {
    const held = Object.entries(envIn(top) ?? {});
    return Object.fromEntries(held.filter(([key, value]) => key in NESTING_SWITCH && (guards.nesting || value === NESTING_SWITCH[key])));
}
/** The harness's part besides its hooks, as one shape: its switches when there are any, and the fork rule when it is listed. */
export function guardsShape(switches, forkRule) {
    return {
        ...(Object.keys(switches).length === 0 ? {} : { [ENV_KEY]: switches }),
        ...(forkRule ? { [DENY_PART]: [FORK_RULE] } : {}),
    };
}
/** That part as the file holds it. */
function guardsPart(top, guards) {
    return guardsShape(switchesIn(top, guards), (permissionsIn(top)?.deny ?? []).includes(FORK_RULE));
}
function without(object, keys) {
    return Object.fromEntries(Object.entries(object).filter(([key]) => !keys.includes(key)));
}
/** The object with the entry where it was, or at the end when it is new. Without the entry when there is nothing to hold. */
function withEntry(object, key, value) {
    return value === undefined ? without(object, [key]) : { ...object, [key]: value };
}
/**
 * The file with the harness's switch and fork rule as they must be, and the project's own entries as and where they are.
 * A part the harness leaves empty goes, unless the project wrote it empty itself.
 */
function withGuards(top, guards) {
    const env = envIn(top);
    const ours = Object.keys(switchesIn(top, guards));
    const wantedEnv = guards.nesting ? { ...env, ...NESTING_SWITCH } : without(env ?? {}, ours);
    const envLeft = Object.keys(wantedEnv).length > 0 || (env !== undefined && ours.length === 0);
    const permissions = permissionsIn(top);
    const deny = permissions?.deny;
    const listed = (deny ?? []).includes(FORK_RULE);
    const others = (deny ?? []).filter((rule) => rule !== FORK_RULE);
    const wantedDeny = guards.forkRule ? (listed ? deny : [...others, FORK_RULE]) : others;
    const denyLeft = wantedDeny !== undefined && (wantedDeny.length > 0 || (deny !== undefined && !listed));
    const wantedPermissions = withEntry({ ...permissions }, "deny", denyLeft ? wantedDeny : undefined);
    const permissionsLeft = Object.keys(wantedPermissions).length > 0 || (permissions !== undefined && !listed);
    const withEnv = withEntry(top, ENV_KEY, envLeft ? wantedEnv : undefined);
    return withEntry(withEnv, PERMISSIONS_KEY, permissionsLeft ? wantedPermissions : undefined);
}
function isOurs(handler) {
    const parsed = Handler.safeParse(handler);
    return parsed.success && parsed.data.command !== undefined && isHarnessHook(parsed.data.command, ID);
}
function splitGroup(group) {
    const handlers = fitTo(group[HOOKS_KEY], Handlers, "a hook group in it");
    const ours = handlers === undefined ? [] : handlers.filter(isOurs);
    if (handlers === undefined || ours.length === 0) {
        return { ours: [], rest: [group] };
    }
    const theirs = handlers.filter((handler) => !isOurs(handler));
    return {
        ours: [{ ...group, [HOOKS_KEY]: ours }],
        rest: theirs.length === 0 ? [] : [{ ...group, [HOOKS_KEY]: theirs }],
    };
}
/** A file that is not there, or is there but empty, holds nothing: the same as one that holds an empty object. */
function split(text) {
    const events = new Map();
    if (text === undefined || text.trim() === "") {
        return { top: {}, events };
    }
    const top = parseJson(text, Json, SETTINGS_FILE);
    const groupsByName = fitTo(top[HOOKS_KEY], Groups.optional(), `its "${HOOKS_KEY}" part`);
    if (groupsByName !== undefined) {
        for (const [name, groups] of Object.entries(groupsByName)) {
            events.set(name, groups.map(splitGroup));
        }
    }
    return { top, events };
}
/** The harness's groups by hook name in one fixed order, then the rest of its part, as text. Nothing when there is none. */
export function partText(groupsByName, others) {
    const filled = Object.entries(groupsByName).filter(([, groups]) => groups.length > 0);
    if (filled.length === 0 && Object.keys(others).length === 0) {
        return undefined;
    }
    return toJsonText({ ...Object.fromEntries(filled.sort(([a], [b]) => a.localeCompare(b, "en"))), ...others });
}
export function part(text, guards) {
    const ours = {};
    const { top, events } = split(text);
    for (const [name, parts] of events) {
        ours[name] = parts.flatMap((group) => group.ours);
    }
    return partText(ours, guardsPart(top, guards));
}
/**
 * The file's text with the wanted groups in it and the project's own content as it is.
 * A wanted group goes where the harness's old one was, or after the project's groups when there was none.
 */
export function withPart(existing, wanted, guards) {
    const { top, events } = split(existing);
    const hooks = {};
    for (const [name, parts] of events) {
        const at = parts.findIndex((group) => group.ours.length > 0);
        const ours = wanted[name] ?? [];
        const groups = parts.flatMap((group, index) => [...group.rest, ...(index === at ? ours : [])]);
        const all = at === -1 ? [...groups, ...ours] : groups;
        if (all.length > 0 || at === -1) {
            hooks[name] = all;
        }
    }
    for (const [name, ours] of Object.entries(wanted)) {
        if (!events.has(name)) {
            hooks[name] = ours;
        }
    }
    const { [HOOKS_KEY]: before, ...others } = top;
    const withHooks = Object.keys(hooks).length === 0
        ? others
        : before === undefined
            ? { ...others, [HOOKS_KEY]: hooks }
            : { ...top, [HOOKS_KEY]: hooks };
    const result = withGuards(withHooks, guards);
    return Object.keys(result).length === 0 ? undefined : toJsonText(result);
}
