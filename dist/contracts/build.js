import * as z from "zod";
/** What a project is built for, which sets how much structure its code gets (decision-171). Apart from the risk level, which is about harm. */
export const BuiltFor = z.enum(["trial", "lasting"]);
/** What each choice means, as setup shows it. */
export const BUILT_FOR = {
    trial: "A quick trial, such as a proof of concept or a demo. The agent builds the simplest thing that shows the idea.",
    lasting: "Built to last. The agent keeps the code structured, generic and easy to extend.",
};
