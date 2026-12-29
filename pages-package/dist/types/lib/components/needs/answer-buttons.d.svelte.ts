import type { Harness } from "../../harness/client.ts";
/** One answer the owner can give: how it is sent, its button, and the words once it is saved. */
export interface Choice {
    label: string;
    /** The button while the answer is being saved. */
    sending: string;
    done: string;
    send: (harness: Harness, project: string) => Promise<unknown>;
}
type $$ComponentProps = {
    choices: readonly [Choice, ...Choice[]];
};
declare const AnswerButtons: import("svelte").Component<$$ComponentProps, {}, "">;
type AnswerButtons = ReturnType<typeof AnswerButtons>;
export default AnswerButtons;
