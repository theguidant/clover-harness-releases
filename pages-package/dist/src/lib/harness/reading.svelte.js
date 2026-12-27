import { messageOf } from "./client.js";
/**
 * One read of the harness that is done again whenever what it shows may have changed. Only one runs at a time: asked
 * again meanwhile, it runs once more after it. What was read stays on screen when a later read fails.
 */
export class Reading {
    state = $state.raw({ kind: "loading" });
    #read;
    #restMs;
    #running = false;
    /** How often it was asked for. A read is done again when it was asked for while it ran. */
    #asked = 0;
    /** `restMs` is how long a read rests before the next one, for a large one whose records change all the time. */
    constructor(read, restMs = 0) {
        this.#read = read;
        this.#restMs = restMs;
    }
    /** What was read last. Nothing before the first read is done, or when it failed. */
    get value() {
        return this.state.kind === "ready" ? this.state.value : undefined;
    }
    async reread() {
        this.#asked += 1;
        if (this.#running) {
            return;
        }
        this.#running = true;
        let answered;
        do {
            answered = this.#asked;
            try {
                this.state = { kind: "ready", value: await this.#read() };
            }
            catch (error) {
                if (this.state.kind !== "ready") {
                    this.state = { kind: "failed", message: messageOf(error) };
                }
            }
            if (this.#restMs > 0) {
                await new Promise((rested) => setTimeout(rested, this.#restMs));
            }
        } while (answered !== this.#asked);
        this.#running = false;
    }
}
