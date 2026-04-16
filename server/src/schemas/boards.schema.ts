import { z } from 'zod';

export const createBoardSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required'),
        background: z.string().optional(),
    }),
});

export const updateBoardSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
    body: z.object({
        title: z.string().min(1).optional(),
        background: z.string().optional(),
        isStarred: z.boolean().optional(),
    }),
});

export const boardIdSchema = z.object({
    params: z.object({
        id: z.string().cuid(),
    }),
});
