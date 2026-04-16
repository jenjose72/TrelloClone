import { z } from 'zod';

export const createCardSchema = z.object({
    body: z.object({
        listId: z.string().cuid(),
        title: z.string().min(1, 'Title is required'),
        description: z.string().optional(),
        position: z.number().optional(),
    }),
});

export const updateCardSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        title: z.string().min(1).optional(),
        description: z.string().optional(),
        dueDate: z.string().datetime().nullable().optional(),
        archived: z.boolean().optional(),
        listId: z.string().cuid().optional(),
        position: z.number().optional(),
    }),
});

export const moveCardSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        listId: z.string().cuid(),
        position: z.number(),
    }),
});

export const cardIdSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
});

export const addLabelSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        labelId: z.string().cuid(),
    }),
});

export const removeLabelSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
        labelId: z.string().cuid(),
    }),
});

export const assignMemberSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        memberId: z.string().cuid(),
    }),
});

export const unassignMemberSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
        memberId: z.string().cuid(),
    }),
});

export const addChecklistItemSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        text: z.string().min(1),
        position: z.number().optional(),
    }),
});

export const updateChecklistItemSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
        itemId: z.string().cuid(),
    }),
    body: z.object({
        text: z.string().min(1).optional(),
        done: z.boolean().optional(),
    }),
});

export const deleteChecklistItemSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
        itemId: z.string().cuid(),
    }),
});
