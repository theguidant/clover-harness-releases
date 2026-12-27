import { type PlacedTask } from "../../rules/task-board.ts";
type $$ComponentProps = {
    title: string;
    tasks: readonly PlacedTask[];
};
declare const TaskColumn: import("svelte").Component<$$ComponentProps, {}, "">;
type TaskColumn = ReturnType<typeof TaskColumn>;
export default TaskColumn;
