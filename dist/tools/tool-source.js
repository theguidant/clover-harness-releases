/** The tools, as one more thing setup keeps right and the check command reports. */
export function toolsAtPinnedState(source) {
    return () => {
        const problems = source.notReady();
        if (problems.length === 0) {
            return undefined;
        }
        return {
            text: problems.join("\n"),
            fix: {
                done: "installed the tools at their pinned versions",
                apply: () => {
                    source.bringToState();
                },
            },
        };
    };
}
