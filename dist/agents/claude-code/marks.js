/**
 * Claude Code sets CLAUDECODE to 1 in every command it runs, its Bash tool included (code.claude.com/docs/en/env-vars).
 * It also names its session in CLAUDE_CODE_SESSION_ID: seen in version 2.1.337 and not in its documentation, so a
 * command may carry the mark and no session.
 */
const MARK = "CLAUDECODE";
const SESSION = "CLAUDE_CODE_SESSION_ID";
export function startedIn(env) {
    if (env[MARK] !== "1") {
        return undefined;
    }
    const session = env[SESSION];
    return session === undefined || session === "" ? {} : { session };
}
