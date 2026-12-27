import { toast } from "svelte-sonner";
import { m } from "../../paraglide/messages.js";
import { isRefusal, messageOf } from "./client.js";
/** Shows an error with its full message and a Copy button. It stays until the person closes it. */
function errorToast(title, error) {
    toast.error(title, {
        description: error,
        duration: Number.POSITIVE_INFINITY,
        closeButton: true,
        classes: { description: "max-h-48 overflow-auto break-words whitespace-pre-wrap select-text" },
        action: {
            label: m.common_copy(),
            onClick: (event) => {
                // The error stays open after it is copied.
                event.preventDefault();
                void copy(`${title}\n${error}`, { done: m.error_copied(), failed: m.error_copy_failed() });
            },
        },
    });
}
/** Keeps a dialog or a panel open when the person clicks a message that lies over it, such as the Copy button of an error. */
export function keepForMessages(event) {
    if (event.target instanceof Element && event.target.closest("[data-sonner-toast]") !== null) {
        event.preventDefault();
    }
}
/** Puts text on the clipboard and says how it went. */
export async function copy(text, { done, failed, about }) {
    try {
        await navigator.clipboard.writeText(text);
        toast.success(done, about === undefined ? {} : { description: about });
    }
    catch (error) {
        toast.error(failed, { description: messageOf(error) });
    }
}
/** Shows the error of a change that failed. */
export function changeFailed(error, { refused, unanswered = refused }) {
    errorToast(isRefusal(error) ? refused : unanswered, messageOf(error));
}
/** Makes a change and says how it went. Gives whether it was made. */
export async function change(send, words) {
    try {
        await send();
        toast.success(words.done);
        return true;
    }
    catch (error) {
        changeFailed(error, words);
        return false;
    }
}
