import type { ComponentProps, Snippet } from "svelte";
import { Button } from "./ui/button/index.ts";
import ConfirmDialog from "./confirm-dialog.svelte";
interface Props extends Omit<ComponentProps<typeof ConfirmDialog>, "open"> {
    disabled?: boolean;
    variant?: ComponentProps<typeof Button>["variant"];
    children: Snippet;
}
declare const ConfirmButton: import("svelte").Component<Props, {}, "">;
type ConfirmButton = ReturnType<typeof ConfirmButton>;
export default ConfirmButton;
