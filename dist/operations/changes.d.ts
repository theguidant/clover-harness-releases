export declare const changeOperations: {
    watch: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("@orpc/server").Schema<AsyncIteratorObject<{
        project: string;
        parts: ("checks" | "work" | "setup" | "commits" | "activity")[];
    }, unknown, void>, import("@orpc/shared").AsyncIteratorClass<{
        project: string;
        parts: ("checks" | "work" | "setup" | "commits" | "activity")[];
    }, unknown, void>>, Record<never, never>, Record<never, never>>;
};
