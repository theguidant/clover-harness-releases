/** The first part another one needs that is off, by whatever turned it off. Nothing when it has all it needs. */
export function missingFor(part, parts, off) {
    return parts.find((other) => part.needs?.includes(other.value) === true && isOff(other, parts, off));
}
/** Whether a part is off: by itself, with its feature, or because a part it needs is off. */
export function isOff(part, parts, off) {
    return off.parts.includes(part.value) || (part.partOf !== undefined && off.features.includes(part.partOf)) || missingFor(part, parts, off) !== undefined;
}
/** A list with one value in it or out of it. */
export const withValue = (values, value, there) => (there ? [...values, value] : values.filter((other) => other !== value));
