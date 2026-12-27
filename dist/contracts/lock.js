import { posix, win32 } from "node:path";
import * as z from "zod";
import { CombinedItem } from "./catalog.js";
import { Settings } from "./settings.js";
import { Sha256 } from "./tool-pin.js";
/** Parts of a path that name no file or folder of their own: nothing, the folder itself, the folder above. */
const NOT_A_NAME = new Set(["", ".", ".."]);
/** A path to a file inside the project. Setup removes files the lock lists, so a path may never lead out of it. */
const ProjectPath = z
    .string()
    .min(1)
    .refine((path) => !posix.isAbsolute(path) && !win32.isAbsolute(path) && !path.split(/[\\/]/).some((part) => NOT_A_NAME.has(part)), { error: "must be a path to a file inside the project" });
/** One file setup wrote, or wrote in. */
const LockedFile = z.strictObject({
    path: ProjectPath,
    /** The fingerprint of the harness's part of the file: all of it when the file is the harness's alone. */
    sha256: Sha256,
    /** True when the whole file is the harness's. False when the project keeps content of its own in it. */
    whole: z.boolean(),
});
/**
 * That the project is still being brought in line with the harness, and since when (decision-164). While it is, checks tell
 * what they would refuse and let it through. `reason` is there when the user turned the mode on again, in their words.
 */
export const SetupMode = z.strictObject({ since: z.iso.datetime(), reason: z.string().min(1).optional() });
/** Faults the project's documents had before the harness, counted per file and rule. Only more than these are told. */
export const KnownFaults = z.record(z.string().min(1), z.record(z.string().min(1), z.number().int().positive()));
/**
 * What setup wrote: the settings it was run with, the items that are on and a fingerprint of every file.
 * The settings here are what setup puts back when the settings file is changed by hand.
 */
export const Lock = z.strictObject({
    settings: Settings,
    items: z.array(CombinedItem),
    files: z.array(LockedFile),
    /** There while the project is being brought in line. */
    setupMode: SetupMode.optional(),
    /** Written when the setup mode ended. */
    knownFaults: KnownFaults.optional(),
});
