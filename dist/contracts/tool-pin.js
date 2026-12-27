import * as z from "zod";
/** The systems the harness's tools are locked for, named as mise names them. WSL counts as Linux. */
export const Platform = z.enum(["macos-arm64", "macos-x64", "linux-x64", "linux-arm64"]);
/** A SHA-256 checksum as the harness writes and reads it: 64 hex digits, small letters. */
export const Sha256 = z.string().regex(/^[0-9a-f]{64}$/);
/**
 * The exact release of a program the harness fetches itself, before anything else can install tools:
 * its version, and the sha256 of its release file for every platform, as its own release lists them.
 */
export const ProgramPin = z.strictObject({
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    sha256: z.record(Platform, Sha256),
});
