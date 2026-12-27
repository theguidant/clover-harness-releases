/**
 * Where an earlier harness noted a fingerprint of each hook file lefthook's install wrote, when lefthook came as an npm package.
 * Setup now writes the hook files itself and knows what they hold, so that note is taken away.
 */
export declare const OLD_NOTE = "info/harness-hooks";
/**
 * Whether a hook file is, as a whole, one lefthook's own install wrote when lefthook came as an npm package: the
 * template's fixed head, an indented function body, its closing brace, then only the line that hands this hook to it.
 * A file with any line of a person's outside that shape is the person's, even when it calls lefthook.
 */
export declare function lefthooks(text: string, hookName: string): boolean;
/**
 * The hooks lefthook's own install wrote that setup does not install. Each one looks for a lefthook that is no longer
 * there, so git would refuse every commit at it.
 */
export declare function leftOver(hooksDir: string, hookNames: readonly string[]): string[];
