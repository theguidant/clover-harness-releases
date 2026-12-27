import { atEveryToolCall, canBlockAt, Moment, noSuchMoment } from "../contracts/moment.js";
import { messageOf } from "../errors.js";
import { usableLock } from "../lock/lock.js";
import { lineForUser, notRight, repairByUser } from "../verify/not-right.js";
import { CHECKS_COMMAND, DISPUTE_WORD, SIDE_OF_MARK } from "../invocation/invocation.js";
import { START_SCRIPT } from "../invocation/start-script.js";
import { followSession } from "../monitor/monitor.js";
import { answered, sendNotices } from "../monitor/notices.js";
import { startTurn } from "../state/turn.js";
import { rememberSession } from "../state/sessions.js";
import { hostIn } from "../hosts/host.js";
import { checkEdit, checkFinish } from "./file-checks.js";
import { lateStart, noteStart } from "./late-start.js";
import { logFailure, runContext, runLogged } from "./run-item.js";
const ALLOW = { kind: "allow" };
const BETWEEN = "\n\n";
const BROKEN_FOR_USER = lineForUser("a hook is broken");
/** There is no lock a hook can use, so no check can run: the project has to be set up again first. */
class SetupNotRight extends Error {
}
/** One answer from many: a block wins, then added text, then allow. Lines for the user become one line. */
function merge(answers) {
    const lines = answers.flatMap((answer) => (answer.forUser === undefined ? [] : [answer.forUser]));
    const forUser = lines.length === 0 ? {} : { forUser: lines.join(" ") };
    const blocks = answers.flatMap((answer) => (answer.kind === "block" ? [answer.message] : []));
    if (blocks.length > 0) {
        return { kind: "block", message: blocks.join(BETWEEN), ...forUser };
    }
    const added = answers.flatMap((answer) => (answer.kind === "add-text" ? [answer.text] : []));
    return added.length === 0 ? { ...ALLOW, ...forUser } : { kind: "add-text", text: added.join(BETWEEN), ...forUser };
}
/**
 * How an agent reports a refusal it holds for wrong. Only where an action was refused before it happened: the checks on
 * files and replies have a way out of their own, and the report counts each time it is taken (decision-121).
 */
function ifWrong(answer, event, refusedBy) {
    if (answer.kind !== "block" || event.moment !== "before-action" || refusedBy.length === 0) {
        return answer;
    }
    const checks = refusedBy.map((name) => `\`sh ${START_SCRIPT} ${CHECKS_COMMAND} ${DISPUTE_WORD} ${name} "<why>"\``).join(" or ");
    return { ...answer, message: `${answer.message}${BETWEEN}Is this refusal a mistake of the check? ${checks} reports it to the user. The refusal stands.` };
}
/** What the checks on project files answer, at the moments an agent's event hands them files. Such items are on at no other moment an agent starts. */
function checkFiles(items, event, context, guard) {
    switch (event.moment) {
        case "after-edit":
            return checkEdit(items, event, context, guard);
        case "on-finish":
            return checkFinish(items, event, context, guard);
        default:
            return [];
    }
}
/**
 * Runs every check that is on for the event's moment, logs each run and gives the one answer. A check that breaks does not
 * take the others along. A chat that never had its start gets the checks of that moment too, with its next message.
 */
function decide(event, deps) {
    const last = usableLock(event.projectDir);
    if (!("lock" in last)) {
        throw new SetupNotRight(last.problem);
    }
    const { lock } = last;
    if (event.moment === "each-prompt") {
        startTurn(event.projectDir, event.session);
    }
    // A reply is blocked once. When the agent is already retrying, only a check on files or one that says so blocks it again.
    const secondTry = isSecondTry(event);
    const context = runContext(deps, lock);
    const errors = [];
    const guard = (items, work) => items.flatMap((item) => {
        try {
            return work(item) ?? [];
        }
        catch (error) {
            errors.push(error);
            return [];
        }
    });
    const late = lateStart(event, lock);
    const eventFor = ({ moments }) => late.start !== undefined && moments.includes(late.start.moment) ? late.start : moments.includes(event.moment) ? event : undefined;
    const items = lock.items.filter((entry) => eventFor(entry) !== undefined);
    const refusedBy = [];
    const answers = guard(items.filter((item) => item.files === undefined), (item) => {
        const letGo = secondTry && deps.wiring.checkFor(item.run.check).everyTry !== true;
        const answer = runLogged(item, eventFor(item) ?? event, context, letGo);
        if (answer.kind === "block") {
            refusedBy.push(item.name);
        }
        return answer.kind === "block" && letGo ? ALLOW : answer;
    });
    const reading = items.filter((item) => item.files !== undefined);
    if (errors.length === 0) {
        noteStart(event, lock, late);
    }
    const told = late.text === undefined ? [] : [{ kind: "add-text", text: late.text }];
    return { answer: ifWrong(merge([...told, ...answers, ...checkFiles(reading, event, context, guard)]), event, refusedBy), errors };
}
/** True when the agent is already retrying after a block. */
function isSecondTry(event) {
    return event.moment === "on-finish" && event.secondTry;
}
/** Why checks broke, each reason once. */
function reasonsOf(errors) {
    return [...new Set(errors.map(messageOf))].join(" ");
}
/** The answer of the checks that did not break, with the fault of those that did. The fault itself stops the agent where a broken hook does. */
function withFaults({ answer, errors }, event, input, deps) {
    const alsoWrong = errors.flatMap((error) => logFailure(input.projectDir, input.moment, error, input.agentId));
    const reasons = [reasonsOf(errors), ...alsoWrong].join(" ");
    const { text, forUser } = account(new Error(reasons), input, event.moment, deps.harness, []);
    const fault = canBlockAt(event.moment) ? { kind: "block", message: text, forUser } : { kind: "add-text", text, forUser };
    return merge([answer, isSecondTry(event) && answer.kind !== "block" ? { kind: "allow", forUser } : fault]);
}
function brokenMessage(moment, reason, repair) {
    return [
        `The harness hook is broken at "${moment}": ${reason}`,
        "This is a fault in the harness, not in your work. Tell the user the harness hook is broken and show them this message.",
        ...repair,
    ].join("\n");
}
/**
 * What the agent and the user hear when no check could give an answer.
 * A lock that cannot be used is a setup that is not right, and is said so. Anything else is a broken hook.
 * At the moment that comes at every tool call the agent can run nothing, so it is told to ask the user for the repair.
 * What else went wrong while saying it is added.
 */
function account(error, input, moment, harness, alsoWrong) {
    const stuck = moment !== undefined && atEveryToolCall(moment);
    if (error instanceof SetupNotRight) {
        const told = notRight([error.message], harness, input.projectDir, stuck ? "user" : "agent");
        return { ...told, text: [told.text, ...alsoWrong].join("\n") };
    }
    const repair = stuck ? repairByUser(harness, input.projectDir) : [];
    return { text: brokenMessage(input.moment, [messageOf(error), ...alsoWrong].join(" "), repair), forUser: BROKEN_FOR_USER };
}
/**
 * What the agent hears when the hook cannot do its work, so that is never silent and never
 * mistaken for a failed check. It stops the agent where a hook can stop it and adds the text
 * elsewhere, with a line for the user. When that cannot be said, or the agent is already retrying
 * after a block, the agent's own hook error is used, which on a retry does not block.
 */
function broken(agent, input, moment, raw, error, harness) {
    const alsoWrong = logFailure(input.projectDir, input.moment, error, agent.id);
    const secondTry = agent.adapter.secondTry(raw);
    const blocking = !secondTry && (moment === undefined || canBlockAt(moment));
    if (moment !== undefined && !secondTry) {
        const { text, forUser } = account(error, input, moment, harness, alsoWrong);
        const answer = blocking ? { kind: "block", message: text } : { kind: "add-text", text, forUser };
        try {
            return agent.adapter.fromAnswer(moment, answer);
        }
        catch (answerError) {
            alsoWrong.push(messageOf(answerError));
        }
    }
    return agent.adapter.failure(account(error, input, moment, harness, alsoWrong).text, blocking);
}
/** What is noted of a session at its first hook: its agent, the agent's transcript file and the session's host. */
function sessionNote(agent, session, raw, env, hosts) {
    const transcript = agent.transcripts?.pathIn(raw);
    const host = hostIn(env, hosts);
    const sideOf = env[SIDE_OF_MARK];
    return {
        session,
        agent: agent.id,
        firstSeen: new Date().toISOString(),
        ...(transcript === undefined ? {} : { transcript }),
        ...(sideOf === undefined || sideOf === "" ? {} : { sideOf }),
        ...(host === undefined ? {} : { host: { id: host.id, address: { ...host.address } } }),
    };
}
/** Keeps what the agent started in the background, and tells the person of what waits for them now that the turn is over. The monitor only shows work, so a fault in it is logged and stops no agent. */
function keepBackground(event, deps) {
    try {
        followSession(event.projectDir, event.session, deps.wiring);
        sendNotices(event.projectDir, deps.harness.sharedDir, deps.wiring);
    }
    catch (error) {
        logFailure(event.projectDir, event.moment, error, event.agent);
    }
}
/**
 * The one program every agent hook calls. An agent the harness does not know is the one failure
 * it cannot answer, because the answer must be in that agent's own terms.
 */
export function runHook(input, deps) {
    const agent = deps.wiring.agentFor(input.agentId);
    const known = Moment.safeParse(input.moment);
    const moment = known.success ? known.data : undefined;
    let raw;
    try {
        raw = JSON.parse(input.readStdin());
        if (moment === undefined) {
            throw new Error(noSuchMoment(input.moment));
        }
        const event = agent.adapter.toEvent(moment, raw, input.projectDir);
        const decided = decide(event, deps);
        const broke = decided.errors.length > 0;
        // Noted only once the checks ran without fault: in a folder that is not set up there is nowhere to note it.
        if (!broke && "session" in event) {
            rememberSession(input.projectDir, sessionNote(agent, event.session, raw, input.env, deps.wiring.hosts));
        }
        if (event.moment === "on-finish") {
            keepBackground(event, deps);
        }
        if (!broke && event.moment === "each-prompt" && event.sentByPerson) {
            answered(event.projectDir, event.session);
        }
        if (broke && decided.answer.kind === "allow" && decided.answer.forUser === undefined) {
            throw new Error(reasonsOf(decided.errors));
        }
        return agent.adapter.fromAnswer(moment, !broke ? decided.answer : withFaults(decided, event, input, deps));
    }
    catch (error) {
        return broken(agent, input, moment, raw, error, deps.harness);
    }
}
