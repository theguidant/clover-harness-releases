/** The names of this machine in an address, as a web address writes them too. */
const THIS_MACHINE = /^(localhost|127(\.\d{1,3}){3}|::1|\[::1\])$/i;
/** A connection address, such as `postgres://user@host:5432/name`. */
const CONNECTION_ADDRESS = /^[a-z][a-z0-9+]*:\/\//i;
/** An address given as a setting of the connection, which wins over the one an option names. */
const ADDRESS_SETTING = /(^|[\s?&])(host|hostaddr|service)\s*=/i;
/** The host each word names: the value of an address option, or the host of a connection address. */
function hostsIn(words, options) {
    return words.flatMap((word, at) => {
        if (options.includes(word)) {
            return [words[at + 1] ?? ""];
        }
        if (CONNECTION_ADDRESS.test(word)) {
            return [URL.canParse(word) ? new URL(word).hostname : ""];
        }
        const joined = options.find((option) => word.startsWith(option.startsWith("--") ? `${option}=` : option));
        return joined === undefined ? [] : [word.slice(joined.length).replace(/^=/, "")];
    });
}
/**
 * True when a command surely stays on this machine: it names at least one address, each is this machine's, and nothing
 * beside them can name another one, such as a word that is a variable. When in doubt the answer is no (decision-165).
 */
export function staysOnThisMachine(words, wholeText, { addressOptions, refusedWith }) {
    const hosts = hostsIn(words, addressOptions);
    return (hosts.length > 0 &&
        hosts.every((host) => THIS_MACHINE.test(host)) &&
        !words.some((word) => word.startsWith("$") || ADDRESS_SETTING.test(word)) &&
        !refusedWith.some((sign) => wholeText.includes(sign)));
}
