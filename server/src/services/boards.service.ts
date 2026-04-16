import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';

export const getAllBoards = async () => {
    return await prisma.board.findMany({
        orderBy: { createdAt: 'desc' },
    });
};

export const createBoard = async (data: { title: string; background?: string }) => {
    return await prisma.board.create({
        data,
    });
};

export const getBoardById = async (id: string) => {
    const board = await prisma.board.findUnique({
        where: { id },
        select: {
            id: true,
            title: true,
            background: true,
            isStarred: true,
            lists: {
                orderBy: { position: 'asc' },
                select: {
                    id: true,
                    title: true,
                    position: true,
                    cards: {
                        where: { archived: false },
                        orderBy: { position: 'asc' },
                        select: {
                            id: true,
                            title: true,
                            description: true,
                            position: true,
                            dueDate: true,
                            labels: {
                                select: {
                                    label: {
                                        select: {
                                            id: true,
                                            name: true,
                                            color: true,
                                        },
                                    },
                                },
                            },
                            members: {
                                select: {
                                    member: {
                                        select: {
                                            id: true,
                                            name: true,
                                            avatarUrl: true,
                                        },
                                    },
                                },
                            },
                            _count: {
                                select: { checklistItems: true }
                            }
                        },
                    },
                },
            },
        },
    });

    if (!board) {
        throw new AppError('Board not found', 404);
    }

    // Flatten the labels and members structure to match what the frontend expects if necessary
    // or keep it as is if the frontend handles this structure.
    // Based on previous code, the frontend likely uses the nested structure.
    // However, I will check if I can flatten it here to reduce payload.

    return board;
};

export const getArchivedCards = async (boardId: string) => {
    return await prisma.card.findMany({
        where: {
            archived: true,
            list: { boardId },
        },
        include: {
            labels: { include: { label: true } },
            members: { include: { member: true } },
        },
        orderBy: { updatedAt: 'desc' },
    });
};

export const updateBoard = async (id: string, data: { title?: string; background?: string }) => {
    const board = await prisma.board.findUnique({ where: { id } });
    if (!board) {
        throw new AppError('Board not found', 404);
    }

    return await prisma.board.update({
        where: { id },
        data,
    });
};

export const deleteBoard = async (id: string) => {
    const board = await prisma.board.findUnique({ where: { id } });
    if (!board) {
        throw new AppError('Board not found', 404);
    }

    return await prisma.board.delete({
        where: { id },
    });
};
