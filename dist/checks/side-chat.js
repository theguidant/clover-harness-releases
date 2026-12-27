import * as z from "zod";
import { Name } from "../contracts/name.js";
import { sideChat } from "../hosts/side-chats.js";
import { NO_CHANGES, roleText, takeHandovers } from "../side-chat/side-chat.js";
import { noteSide } from "../state/side-chats.js";
import { allowed, defineCheck } from "./check.js";
const told = (text, rule) => ({ answer: { kind: "add-text", text }, rules: [rule], facts: {} });
/** What an agent is told at this step: that its chat is a side chat, or what side chats handed to it. Each once. */
function news(projectDir, session, wiring) {
    const side = sideChat(projectDir, session, wiring);
    if (side === undefined) {
        const handed = takeHandovers(projectDir, session, wiring);
        return handed === undefined ? allowed() : told(handed, "handed-over");
    }
    if (side.told) {
        return allowed();
    }
    noteSide(projectDir, session, { ...side, told: true });
    return told(roleText(wiring.workState.label), "side-chat");
}
/**
 * Keeps a side chat to its role (decision-169): its agent is told that it is one, and is refused changes to what the main
 * agent works on. The main agent is told what a side chat hands over. Does nothing in a project with no side chat.
 */
export const sideChats = defineCheck({
    name: "side-chat",
    readsFiles: false,
    onlyAt: ["each-prompt", "before-action", "at-commit"],
    /** The skill behind the command that opens a side chat. */
    options: z.strictObject({ skill: Name }),
    files: () => [],
    skills: ({ skill }) => [skill],
    work(event, _options, { wiring }) {
        const { projectDir } = event;
        const session = event.moment === "at-commit" ? event.madeBy?.session : event.session;
        if (session === undefined) {
            return allowed();
        }
        const changed = event.moment === "at-commit"
            ? wiring.versionControl.stagedFiles(projectDir, ["**"], event.index).plain
            : event.moment === "before-action" && event.action.kind === "change-file"
                ? event.action.files
                : [];
        if (changed.some((file) => !wiring.workState.owns(file)) && sideChat(projectDir, session, wiring) !== undefined) {
            return { answer: { kind: "block", message: NO_CHANGES }, rules: ["change-in-side-chat"], facts: {} };
        }
        // A sub-agent is told nothing: what is for the chat is told to the chat's own agent.
        if (event.moment === "at-commit" || (event.moment === "before-action" && event.bySubAgent !== undefined)) {
            return allowed();
        }
        return news(projectDir, session, wiring);
    },
});
