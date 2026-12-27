import { Unusable } from "../errors.js";
import { knownSessions } from "../state/sessions.js";
/** The user as the git host knows them on this machine. Nothing when its tool is not installed or nobody is signed in. */
function atGitHost({ gitHost, tools }, env) {
    let program;
    try {
        program = tools.programOf(gitHost.tool);
    }
    catch (error) {
        if (error instanceof Unusable) {
            return undefined;
        }
        throw error;
    }
    return gitHost.account(program, gitHost.environment(env).env);
}
/** The model the session's agent works with now. Nothing when the agent keeps no transcript or has not written yet. */
function modelOf(projectDir, session, { agentFor }) {
    const record = knownSessions(projectDir).find((known) => known.session === session);
    return record?.transcript === undefined ? undefined : agentFor(record.agent).transcripts?.model(record.transcript);
}
/** The user as an owner or an author: by their account at the git host, or by the name git writes in their commits. Nothing when neither is known. */
export function userIn(projectDir, parts, env) {
    const user = atGitHost(parts, env) ?? parts.versionControl.userName(projectDir);
    return user === undefined ? undefined : asName(user);
}
/** A name as the work state writes who did something. */
function asName(name) {
    return `@${name}`;
}
/** The agent of a session as an owner or an author: by its model, or by its own name when it does not say which model it is. */
export function agentNameIn(projectDir, { agent, session }, parts) {
    return asName(modelOf(projectDir, session, parts) ?? agent);
}
/**
 * Who works on a task in an agent's session, as its owners (decision-78): the user, by their account at the git host, or
 * by the name git writes in their commits when they are not signed in there, and the agent.
 */
export function ownersIn(projectDir, { agent, session }, parts, env) {
    const user = userIn(projectDir, parts, env);
    return [...(user === undefined ? [] : [user]), agentNameIn(projectDir, { agent, session }, parts)];
}
