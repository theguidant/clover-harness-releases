/**
 * The git setting for a machine that signs in to a repository's host with an SSH key only, when the repository is
 * named by an HTTPS address: git then reads every HTTPS address of that host over SSH. Nothing for an address of
 * another kind, and for one with a port, which the short SSH form cannot name.
 */
export function sshSetting(source) {
    if (!URL.canParse(source)) {
        return undefined;
    }
    const { protocol, hostname, port } = new URL(source);
    if (protocol !== "https:" || port !== "") {
        return undefined;
    }
    return { host: hostname, command: `git config --global url."git@${hostname}:".insteadOf "https://${hostname}/"` };
}
