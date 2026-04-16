import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';

export const createList = async (data: { boardId: string; title: string; position?: number }) => {
    const board = await prisma.board.findUnique({ where: { id: data.boardId } });
    if (!board) {
        throw new AppError('Board not found', 404);
    }

    // If position is not provided, find the max position and add 1
    let position = data.position;
    if (position === undefined) {
        const lastList = await prisma.list.findFirst({
            where: { boardId: data.boardId },
            orderBy: { position: 'desc' },
        });
        position = (lastList?.position ?? 0) + 1.0;
    }

    return await prisma.list.create({
        data: {
            boardId: data.boardId,
            title: data.title,
            position,
        },
    });
};

export const updateList = async (id: string, data: { title?: string }) => {
    const list = await prisma.list.findUnique({ where: { id } });
    if (!list) {
        throw new AppError('List not found', 404);
    }

    return await prisma.list.update({
        where: { id },
        data,
    });
};

export const updateListPosition = async (id: string, position: number) => {
    const list = await prisma.list.findUnique({ where: { id } });
    if (!list) {
        throw new AppError('List not found', 404);
    }

    return await prisma.list.update({
        where: { id },
        data: { position },
    });
};

export const deleteList = async (id: string) => {
    const list = await prisma.list.findUnique({ where: { id } });
    if (!list) {
        throw new AppError('List not found', 404);
    }

    return await prisma.list.delete({
        where: { id },
    });
};
