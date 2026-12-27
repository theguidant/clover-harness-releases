import * as z from "zod";
/** The systems the harness's tools are locked for, named as mise names them. WSL counts as Linux. */
export declare const Platform: z.ZodEnum<{
    "macos-arm64": "macos-arm64";
    "macos-x64": "macos-x64";
    "linux-x64": "linux-x64";
    "linux-arm64": "linux-arm64";
}>;
export type Platform = z.infer<typeof Platform>;
/** A SHA-256 checksum as the harness writes and reads it: 64 hex digits, small letters. */
export declare const Sha256: z.ZodString;
/**
 * The exact release of a program the harness fetches itself, before anything else can install tools:
 * its version, and the sha256 of its release file for every platform, as its own release lists them.
 */
export declare const ProgramPin: z.ZodObject<{
    version: z.ZodString;
    sha256: z.ZodRecord<z.ZodEnum<{
        "macos-arm64": "macos-arm64";
        "macos-x64": "macos-x64";
        "linux-x64": "linux-x64";
        "linux-arm64": "linux-arm64";
    }>, z.ZodString>;
}, z.core.$strict>;
export type ProgramPin = z.infer<typeof ProgramPin>;
