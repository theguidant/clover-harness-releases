import { requireLock } from "../lock/lock.js";
/** For each item that is on: the layer that switched it on, when it runs and why it exists. */
export function explain(projectDir, catalog) {
    return requireLock(projectDir).items.flatMap((item) => {
        const runs = `from ${item.layer}, runs ${item.moments.join(", ")}`;
        if (item.reason !== undefined) {
            // An item the project added itself is a check, and says itself why it exists.
            return [`${item.name} (check, ${runs})`, `  Why: ${item.reason}`];
        }
        const entry = catalog.items.get(item.name);
        if (entry === undefined) {
            throw new Error(`"${item.name}" is on in this project but is not in the catalog. Run setup again.`);
        }
        return [
            `${item.name} (${entry.kind}, ${runs})`,
            `  Why: ${entry.reason}`,
            `  Example: ${entry.example}`,
        ];
    });
}
