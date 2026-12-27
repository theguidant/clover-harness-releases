import type { Snippet } from "svelte";
import type { TranscriptStep } from "../../harness/types.ts";
type $$ComponentProps = {
    session: string;
    children: Snippet<[readonly TranscriptStep[]]>;
};
declare const FromTranscript: import("svelte").Component<$$ComponentProps, {}, "">;
type FromTranscript = ReturnType<typeof FromTranscript>;
export default FromTranscript;
