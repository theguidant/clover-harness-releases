import { forgetBlocks } from "./blocked-finishes.js";
import { takeStopping } from "./stopping.js";
/**
 * Starts a turn with nothing left over from the last one. A turn that was cut short must leave the next one
 * neither its reason to stop nor its count of blocked finishes.
 */
export function startTurn(projectDir, session) {
    takeStopping(projectDir, session);
    forgetBlocks(projectDir, session);
}
