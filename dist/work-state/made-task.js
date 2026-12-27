/** That a project has a task the harness makes for it, as one more thing setup keeps right. It is made once: a task with its title counts, whatever its status. */
export function taskMade(workState, tools, task, { why, purpose }) {
    return (projectDir) => {
        if (workState.tasks(projectDir).some(({ title }) => title === task.title)) {
            return undefined;
        }
        return {
            text: `${why}, and ${workState.label} has no task "${task.title}".`,
            fix: {
                done: `created the task "${task.title}" in ${workState.label}, for ${purpose}`,
                apply: () => {
                    workState.createTask(tools.programOf(workState.tool), projectDir, task);
                },
            },
        };
    };
}
