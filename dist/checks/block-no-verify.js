import { endingOf, runProgram, withNodeFirst } from "../tools/run.js";
/** Reading one command takes a fraction of a second. Far past this, the tool is stuck. */
const TIME_LIMIT_MS = 10_000;
/** What exit status the tool ends with when it refuses a command. */
const REFUSED = 2;
/** What the tool says of a command it could not read, whatever the cause. It has no exit status of its own for that. */
const UNREAD = "so it cannot confirm that git hooks are not bypassed";
/** The tool's name, said with what it is. */
const NAMED = "The check for ways around git's checks (block-no-verify)";
/**
 * block-no-verify reads the command as an agent's hook hands it a shell tool's call, in the form it reads for every agent.
 * It refuses `--no-verify`, another hooks folder, aliases and shells that hide them, and a command it cannot read.
 * It is a Node program, so it is run on the Node that runs the harness.
 */
export function blockNoVerify(run = runProgram, env = process.env, nodeFile = process.execPath) {
    return {
        tool: "block-no-verify",
        judge(program, command, projectDir) {
            const call = JSON.stringify({ hook_event_name: "PreToolUse", tool_name: "Bash", tool_input: { command } });
            const ran = run(program, [], withNodeFirst(env, nodeFile), TIME_LIMIT_MS, projectDir, call);
            if (ran.status === 0) {
                return { refused: false };
            }
            const why = ran.stderr.trim();
            if (ran.status !== REFUSED) {
                throw new Error(`${NAMED} failed: it ${endingOf(ran)}: ${why}`);
            }
            if (why === "") {
                throw new Error(`${NAMED} refused the command but gave no reason.`);
            }
            return { refused: true, why, unread: why.includes(UNREAD) };
        },
    };
}
