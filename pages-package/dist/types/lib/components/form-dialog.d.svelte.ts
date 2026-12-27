import type { Snippet } from "svelte";
interface Props {
    open: boolean;
    title: string;
    description: string;
    /** The word on the button that sends it. */
    action: string;
    /** The same button while it is being sent. */
    sending?: string;
    /** Whether what was filled in can be sent. */
    ready?: boolean;
    /** Sends it, and gives whether it worked. The dialog closes when it did. */
    send: () => Promise<boolean>;
    children?: Snippet;
}
declare const FormDialog: import("svelte").Component<Props, {}, "open">;
type FormDialog = ReturnType<typeof FormDialog>;
export default FormDialog;
