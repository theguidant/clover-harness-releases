import type { Snippet } from "svelte";
interface Props {
    title: string;
    /** A line above the title, such as a state. */
    above?: Snippet;
    about?: Snippet;
    actions?: Snippet;
    children?: Snippet;
}
declare const PanelFrame: import("svelte").Component<Props, {}, "">;
type PanelFrame = ReturnType<typeof PanelFrame>;
export default PanelFrame;
