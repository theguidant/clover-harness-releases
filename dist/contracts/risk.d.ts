import * as z from "zod";
/** How much is at stake in a project, which sets where the user's yes is needed (decisions 99, 100 and 144). */
export declare const RiskLevel: z.ZodEnum<{
    low: "low";
    normal: "normal";
    high: "high";
}>;
export type RiskLevel = z.infer<typeof RiskLevel>;
/** What each risk level means, as setup shows it. */
export declare const RISK_LEVELS: Readonly<Record<RiskLevel, string>>;
