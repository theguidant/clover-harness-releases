/**
 * A session host: the program an agent's session runs in, such as a terminal multiplexer or Orca, when that program can
 * type into the session from outside. The harness never starts agents, so it reaches a running one only through its host.
 * A new host is its folder under hosts/ and one line in hosts/registry.ts; each host offers only the actions its program
 * can take.
 */
import { z } from "zod";
/** What a person can do to a running session through its host. */
export declare const HostAction: z.ZodEnum<{
    send: "send";
    interrupt: "interrupt";
    stop: "stop";
    show: "show";
}>;
export type HostAction = z.infer<typeof HostAction>;
/** What showing a session brings forward: the session itself, or only the workspace it is in. */
export declare const HostOpens: z.ZodEnum<{
    session: "session";
    workspace: "workspace";
}>;
/** Where a session sits in its host, read from the environment the agent runs in. */
export type HostAddress = Readonly<Record<string, string>>;
/** One program to run: the program, then its arguments. */
export type Command = readonly [string, ...string[]];
/** A new tab to open in a host: its title, the folder it starts in, and the command that is run there by the user's shell. */
export interface NewTab {
    title: string;
    folder: string;
    command: string;
    /** The user's shell, for a host that starts a program with none around it. */
    shell: string;
}
/** A new chat to start in a host: the agent's program, the folder it works in, and its first message. */
interface NewChat {
    program: string;
    folder: string;
    message: string;
}
/** A work folder to make for a second agent: its name and branch, and the commit it starts from. */
interface NewWorkFolder {
    projectDir: string;
    name: string;
    branch: string;
    commit: string;
}
/** A work folder a host made: where it is, and its branch, which differs from the one asked for when that name was taken. */
export interface MadeWorkFolder {
    folder: string;
    branch: string;
}
/** Where a session is open in its host now, as its host names it, and what bringing it forward needs. */
export interface HostPlace {
    /** Such as "clover-harness, main harness chat": the workspace and the tab. */
    label: string;
    /** What showing it brings forward. */
    opens: z.infer<typeof HostOpens>;
    /** What the host's show commands need, such as the workspace's id. */
    facts: Readonly<Record<string, string>>;
}
export interface Host {
    id: string;
    /** The host's name as people know it. */
    label: string;
    /** Where the session sits, when the agent runs in this host. Nothing when it does not. */
    addressIn(env: Readonly<Record<string, string | undefined>>): HostAddress | undefined;
    /**
     * The name of the conversation the session belongs to, which stays the same when the host restarts the agent and the
     * agent resumes under a new session id. Only a host whose places never pass to another conversation has one: a
     * terminal pane does, since a new agent can start in it.
     */
    conversation?: (address: HostAddress) => string;
    /** The commands that type a message into the session and submit it. */
    send?: (address: HostAddress, text: string) => Command[];
    /** The commands that interrupt the agent's turn, as pressing Escape does in Claude Code and Codex. */
    interrupt?: (address: HostAddress) => Command[];
    /** The commands that end the agent, as pressing Ctrl-C three times does in Claude Code, busy or not. */
    stop?: (address: HostAddress) => Command[];
    /** The command that asks the host where the session is open now, and how to read its answer. Nothing when it can't be asked. */
    locate?: {
        command: (address: HostAddress) => Command;
        read: (printed: string, address: HostAddress) => HostPlace | undefined;
    };
    /** The commands that bring the session to the front, with where the host said it is open, for a host that can be asked. */
    show?: (address: HostAddress, place: HostPlace | undefined) => Command[];
    /** The command that opens a new tab next to the session and runs a command in it. */
    openTab?: (address: HostAddress, tab: NewTab) => Command;
    /** The command that starts an agent with a conversation of its own, as the host starts any new one. Not there for a host that has only terminals. */
    startChat?: (address: HostAddress, chat: NewChat) => Command;
    /** The command that makes a work folder the host keeps as a workspace of its own, and how to read its answer. Without it the harness has git make the folder. */
    workFolder?: {
        command: (address: HostAddress, wanted: NewWorkFolder) => Command;
        read: (printed: string) => MadeWorkFolder | undefined;
    };
    /**
     * The id of the host's app on a Mac, for a host whose show commands leave its window behind the other programs. Showing
     * a session then also brings the app to the front.
     */
    macApp?: string;
}
/** The keys a host types to interrupt or end an agent. */
export declare const ESCAPE = "\u001B";
/** Ctrl-C three times: twice ends an idle Claude Code, but only interrupts a busy one (seen 2026-12-21, Claude Code 2.1.353). */
export declare const STOP_KEYS: string;
/** A value the address was made with; every address holds the keys its host's addressIn wrote. */
export declare function part(address: HostAddress, key: string): string;
/** The host a session runs in, from the environment of its agent, with its address there. */
export declare function hostIn(env: Readonly<Record<string, string | undefined>>, hosts: readonly Host[]): {
    id: string;
    address: HostAddress;
} | undefined;
/** The actions a host can take, in a fixed order. */
export declare function actionsOf(host: Host): HostAction[];
export declare function hostById(id: string, hosts: readonly Host[]): Host;
/** The commands for one action on a session, or a plain refusal when its host can't take that action. */
export declare function commandsFor(host: Host, action: HostAction, address: HostAddress, text?: string, place?: HostPlace): Command[];
export {};
