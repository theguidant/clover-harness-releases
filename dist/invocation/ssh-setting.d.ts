/** The git setting by which a machine reads a host's HTTPS addresses over SSH. */
interface SshSetting {
    host: string;
    /** The command that sets it for the user, as typed in a shell. */
    command: string;
}
/**
 * The git setting for a machine that signs in to a repository's host with an SSH key only, when the repository is
 * named by an HTTPS address: git then reads every HTTPS address of that host over SSH. Nothing for an address of
 * another kind, and for one with a port, which the short SSH form cannot name.
 */
export declare function sshSetting(source: string): SshSetting | undefined;
export {};
