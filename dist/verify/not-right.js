import { INSTALL_COMMAND, ONLY_THE_USER, SETUP_COMMAND, setupCommand } from "../invocation/invocation.js";
import { startCommand } from "../invocation/start-script.js";
import { notThere } from "../invocation/place.js";
import { counted } from "../files/words.js";
/** How many problems are listed. More would crowd out the way to put them right. */
const MOST_LISTED = 20;
/** How long a listed problem may be. With the most problems listed, the text stays within what an agent's hook takes. */
const LONGEST_LISTED = 400;
/** The line a user sees: what was found, and who knows more. */
export function lineForUser(found) {
    return `Harness: ${found}. The agent has the details.`;
}
function listed(problem) {
    return problem.length > LONGEST_LISTED ? `${problem.slice(0, LONGEST_LISTED)} ... (cut short)` : problem;
}
const ASK = {
    agent: {
        run: "To put it right, run:",
        inWords: (command) => `To put it right, run the harness command "${command}" for this project.`,
    },
    user: {
        run: "Ask the user to run this in a terminal:",
        inWords: (command) => `Ask the user to run the harness command "${command}" for this project in a terminal.`,
    },
};
/** How to put the project right: the command itself, or in words when its paths cannot be written in a command. */
function wayForward(harness, projectDir, by) {
    const command = setupCommand(harness, projectDir);
    if (command === undefined) {
        return [
            ASK[by].inWords(SETUP_COMMAND),
            "The command is not written out here, because a folder name in its path holds \" $ ` or \\.",
        ];
    }
    return [ASK[by].run, `  ${command}`];
}
/**
 * What is added where a hook that cannot do its work refuses every tool call:
 * the agent can put nothing right itself, so it asks the user to.
 */
export function repairByUser(harness, projectDir) {
    return [
        "Every tool call is refused until this is put right, so you cannot put it right yourself.",
        ...wayForward(harness, projectDir, "user"),
    ];
}
/** What the setup command does to a change made by hand: only to the files setup wrote, never to one the project writes. */
const UNDOES = "That command undoes changes made by hand to the files setup wrote.";
/**
 * What is said when the project's harness files are not as setup would write them.
 * One wording, whoever found it: the check at session start, or a hook that cannot use the lock.
 * The text reads right for an agent and for a person, because some agents show a hook's failure to the user only.
 */
export function notRight(problems, harness, projectDir, by = "agent") {
    const more = problems.length - MOST_LISTED;
    const way = by === "user"
        ? [...repairByUser(harness, projectDir), UNDOES]
        : [
            ...wayForward(harness, projectDir, by),
            `${UNDOES} ${ONLY_THE_USER}`,
            "An agent tells the user this in one line before it runs the command.",
        ];
    const text = [
        "The harness setup in this project is not right:",
        ...problems.slice(0, MOST_LISTED).map((problem) => `- ${listed(problem)}`),
        ...(more > 0 ? [`- And ${String(more)} more.`] : []),
        ...way,
    ].join("\n");
    const forUser = lineForUser(`the setup in this project is not right (${counted(problems.length, "problem")})`);
    return { text, forUser };
}
/** What stays so while the harness cannot run, after the words that say until when. */
const UNTIL = "none of this project's checks run and a change to a file with an edit tool is refused.";
/**
 * What is said when the harness program is not at its place: its version is not on the machine yet, or the harness's
 * own repository is not built. A script says it, because the program is not there to say it.
 */
export function notInstalled(place) {
    if (place.kind === "shared") {
        // A version that names where it is fetched from is fetched by the start script. Any other was put there by hand.
        const way = place.release === undefined
            ? [
                `You cannot put this right from inside the session. Ask the user to put version ${place.version} of Clover Harness, with the Node it runs on, on this machine.`,
            ]
            : [
                "To put it right, run this in the project folder:",
                `  ${startCommand} ${SETUP_COMMAND}`,
                "It fetches the harness once, which can take a few minutes, and sets this copy of the project up.",
            ];
        const text = [`Clover Harness cannot run here yet: ${notThere(place)}.`, `Until it is, ${UNTIL}`, ...way].join("\n");
        return { text, forUser: lineForUser(`version ${place.version} is not on this machine`) };
    }
    const text = [
        `Clover Harness is not built in this copy of the project: ${notThere(place)}.`,
        `Until it is, ${UNTIL}`,
        "To put it right, run this in the project folder:",
        `  ${INSTALL_COMMAND}`,
        "After that the harness says what is left to do.",
    ].join("\n");
    return { text, forUser: lineForUser("not built in this copy of the project") };
}
/**
 * What is said when an agent's hook finds no node program to start the harness with. The agent's own shell may well
 * have one, so the agent is told it is the hooks' PATH and that only the user can put that right.
 */
export function noNode() {
    const text = [
        "Clover Harness cannot run: the PATH your hooks run with holds no node program.",
        `Until it does, ${UNTIL}`,
        "You cannot put this right from inside the session. Ask the user to install Node.js, or to start you from a shell whose PATH holds node.",
    ].join("\n");
    return { text, forUser: lineForUser("no node program on the PATH of the agent's hooks") };
}
