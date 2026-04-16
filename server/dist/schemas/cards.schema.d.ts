import { z } from 'zod';
export declare const createCardSchema: z.ZodObject<{
    body: z.ZodObject<{
        listId: z.ZodString;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        position: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        listId: string;
        position?: number | undefined;
        description?: string | undefined;
    }, {
        title: string;
        listId: string;
        position?: number | undefined;
        description?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        title: string;
        listId: string;
        position?: number | undefined;
        description?: string | undefined;
    };
}, {
    body: {
        title: string;
        listId: string;
        position?: number | undefined;
        description?: string | undefined;
    };
}>;
export declare const updateCardSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        archived: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        title?: string | undefined;
        archived?: boolean | undefined;
        description?: string | undefined;
        dueDate?: string | null | undefined;
    }, {
        title?: string | undefined;
        archived?: boolean | undefined;
        description?: string | undefined;
        dueDate?: string | null | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        title?: string | undefined;
        archived?: boolean | undefined;
        description?: string | undefined;
        dueDate?: string | null | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        title?: string | undefined;
        archived?: boolean | undefined;
        description?: string | undefined;
        dueDate?: string | null | undefined;
    };
}>;
export declare const moveCardSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        listId: z.ZodString;
        position: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        position: number;
        listId: string;
    }, {
        position: number;
        listId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        position: number;
        listId: string;
    };
}, {
    params: {
        id: string;
    };
    body: {
        position: number;
        listId: string;
    };
}>;
export declare const cardIdSchema: z.ZodObject<{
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
export declare const addLabelSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        labelId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        labelId: string;
    }, {
        labelId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        labelId: string;
    };
}, {
    params: {
        id: string;
    };
    body: {
        labelId: string;
    };
}>;
export declare const removeLabelSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
        labelId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        labelId: string;
    }, {
        id: string;
        labelId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
        labelId: string;
    };
}, {
    params: {
        id: string;
        labelId: string;
    };
}>;
export declare const assignMemberSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        memberId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        memberId: string;
    }, {
        memberId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        memberId: string;
    };
}, {
    params: {
        id: string;
    };
    body: {
        memberId: string;
    };
}>;
export declare const unassignMemberSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
        memberId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        memberId: string;
    }, {
        id: string;
        memberId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
        memberId: string;
    };
}, {
    params: {
        id: string;
        memberId: string;
    };
}>;
export declare const addChecklistItemSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        text: z.ZodString;
        position: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        text: string;
        position?: number | undefined;
    }, {
        text: string;
        position?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        text: string;
        position?: number | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        text: string;
        position?: number | undefined;
    };
}>;
export declare const updateChecklistItemSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
        itemId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        itemId: string;
    }, {
        id: string;
        itemId: string;
    }>;
    body: z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        done: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        text?: string | undefined;
        done?: boolean | undefined;
    }, {
        text?: string | undefined;
        done?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
        itemId: string;
    };
    body: {
        text?: string | undefined;
        done?: boolean | undefined;
    };
}, {
    params: {
        id: string;
        itemId: string;
    };
    body: {
        text?: string | undefined;
        done?: boolean | undefined;
    };
}>;
export declare const deleteChecklistItemSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
        itemId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        itemId: string;
    }, {
        id: string;
        itemId: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
        itemId: string;
    };
}, {
    params: {
        id: string;
        itemId: string;
    };
}>;
