import * as z from "zod";
/** How much is at stake in a project, which sets where the user's yes is needed (decisions 99, 100 and 144). */
export const RiskLevel = z.enum(["low", "normal", "high"]);
/** What each risk level means, as setup shows it. */
export const RISK_LEVELS = {
    low: "A prototype or an experiment. The agent merges by itself once the checks pass. Mutation testing, which plants small faults to see that the tests notice, does not run.",
    normal: "Work that is meant to last. The agent merges by itself once the checks pass, and mutation testing runs where the project has it.",
    high: "Money, personal data or people who depend on it. The user approves the plan, a second agent reviews the work, and it joins the main branch only after the user's yes.",
};
