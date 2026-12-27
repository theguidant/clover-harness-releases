import { PART_END, PART_START } from "../conditions/rules-file.js";
/** What the harness's part says about itself, so nobody edits it by hand. */
const HEAD = `## Rules for every agent\n\nClover Harness writes this part, between its two markers, and setup puts it back as it was. Write this project's own rules outside it.`;
/**
 * The harness's part of AGENTS.md for these items, markers included, with line feeds: the rules each item's check gives,
 * in the order of the items (decision-27). Nothing when no check gives any.
 */
export function harnessPart(items, context) {
    const texts = items.flatMap((item) => {
        const text = context.wiring.checkFor(item.run.check).rulesText?.(item.run.options, context);
        return text === undefined ? [] : [text.replace(/\r\n/g, "\n").trim()];
    });
    return texts.length === 0 ? undefined : [PART_START, HEAD, ...texts, PART_END].join("\n\n");
}
