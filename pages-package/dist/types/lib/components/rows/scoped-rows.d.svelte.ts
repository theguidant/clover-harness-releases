import type { Snippet } from "svelte";
import type { Project } from "../../harness/project.svelte.ts";
type $$ComponentProps<T extends {
    project: Project;
}> = {
    items: readonly T[];
    id: (item: T) => string;
    children: Snippet<[T]>;
};
declare function $$render<T extends {
    project: Project;
}>(): {
    props: $$ComponentProps<T>;
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T extends {
    project: Project;
}> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T extends {
        project: Project;
    }>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T extends {
        project: Project;
    }>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const ScopedRows: $$IsomorphicComponent;
type ScopedRows<T extends {
    project: Project;
}> = InstanceType<typeof ScopedRows<T>>;
export default ScopedRows;
