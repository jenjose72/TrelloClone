import { z } from 'zod';

export const createListSchema = z.object({
    body: z.object({
        boardId: z.string().cuid(),
        title: z.string().min(1, 'Title is required'),
        position: z.number().optional(),
    }),
});

export const updateListSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        title: z.string().min(1).optional(),
    }),
});

export const updateListPositionSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        position: z.number(),
    }),
});

export const listIdSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
});
