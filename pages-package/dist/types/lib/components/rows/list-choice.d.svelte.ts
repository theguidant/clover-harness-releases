type $$ComponentProps<K extends string> = {
    chosen: K;
    choices: readonly {
        key: K;
        label: string;
    }[];
};
declare function $$render<K extends string>(): {
    props: $$ComponentProps<K>;
    exports: {};
    bindings: "chosen";
    slots: {};
    events: {};
};
declare class __sveltets_Render<K extends string> {
    props(): ReturnType<typeof $$render<K>>['props'];
    events(): ReturnType<typeof $$render<K>>['events'];
    slots(): ReturnType<typeof $$render<K>>['slots'];
    bindings(): "chosen";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <K extends string>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<K>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<K>['props']>, ReturnType<__sveltets_Render<K>['events']>, ReturnType<__sveltets_Render<K>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<K>['bindings']>;
    } & ReturnType<__sveltets_Render<K>['exports']>;
    <K extends string>(internal: unknown, props: ReturnType<__sveltets_Render<K>['props']> & {}): ReturnType<__sveltets_Render<K>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const ListChoice: $$IsomorphicComponent;
type ListChoice<K extends string> = InstanceType<typeof ListChoice<K>>;
export default ListChoice;
