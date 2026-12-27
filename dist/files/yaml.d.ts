import type * as z from "zod";
/** Reads a YAML text and checks it against a contract. The error names where the text came from. */
export declare function parseYaml<T>(text: string, schema: z.ZodType<T>, source: string): T;
