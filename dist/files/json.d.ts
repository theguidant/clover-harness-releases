import * as z from "zod";
export declare function sha256(text: string): string;
export declare function toJsonText(value: unknown): string;
/** Writes a file and the folders above it. */
export declare function writeText(path: string, text: string): void;
export declare function writeJson(path: string, value: unknown): void;
/** A file's bytes. When the system will not open the file, that is told as unusable data, under the file's name. */
export declare function readBytes(path: string, name: string): Buffer;
/** A file's text, or nothing when the file is not there. An error names the file as the user knows it. */
export declare function readTextIfThere(path: string, name?: string): string | undefined;
/** Checks data against a contract. The error names where the data came from. */
export declare function fitTo<T>(data: unknown, schema: z.ZodType<T>, source: string): T;
export declare function parseJson<T>(text: string, schema: z.ZodType<T>, source: string): T;
export declare function readJson<T>(path: string, schema: z.ZodType<T>, name?: string): T;
