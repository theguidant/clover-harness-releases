import type { PartSwitch } from "../harness/types.ts";
/** The switches as they stand while they are edited: the features turned off, and the parts turned off by themselves. */
export interface TurnedOff {
    features: readonly string[];
    parts: readonly string[];
}
/** The first part another one needs that is off, by whatever turned it off. Nothing when it has all it needs. */
export declare function missingFor(part: PartSwitch, parts: readonly PartSwitch[], off: TurnedOff): PartSwitch | undefined;
/** Whether a part is off: by itself, with its feature, or because a part it needs is off. */
export declare function isOff(part: PartSwitch, parts: readonly PartSwitch[], off: TurnedOff): boolean;
/** A list with one value in it or out of it. */
export declare const withValue: (values: readonly string[], value: string, there: boolean) => string[];
