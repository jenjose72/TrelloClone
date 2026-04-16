import { z } from 'zod';
export declare const createListSchema: z.ZodObject<{
    body: z.ZodObject<{
        boardId: z.ZodString;
        title: z.ZodString;
        position: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        boardId: string;
        position?: number | undefined;
    }, {
        title: string;
        boardId: string;
        position?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        title: string;
        boardId: string;
        position?: number | undefined;
    };
}, {
    body: {
        title: string;
        boardId: string;
        position?: number | undefined;
    };
}>;
export declare const updateListSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title?: string | undefined;
    }, {
        title?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        title?: string | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        title?: string | undefined;
    };
}>;
export declare const updateListPositionSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        position: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        position: number;
    }, {
        position: number;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        position: number;
    };
}, {
    params: {
        id: string;
    };
    body: {
        position: number;
    };
}>;
export declare const listIdSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
}, {
    params: {
        id: string;
    };
}>;
