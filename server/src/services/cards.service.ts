import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';

export const createCard = async (data: { listId: string; title: string; description?: string; position?: number }) => {
    const list = await prisma.list.findUnique({ where: { id: data.listId } });
    if (!list) throw new AppError('List not found', 404);

    let position = data.position;
    if (position === undefined) {
        const lastCard = await prisma.card.findFirst({
            where: { listId: data.listId },
            orderBy: { position: 'desc' },
        });
        position = (lastCard?.position ?? 0) + 1.0;
    }

    return await prisma.card.create({
        data: {
            listId: data.listId,
            title: data.title,
            description: data.description,
            position,
        },
    });
};

export const getCardById = async (id: string) => {
    const card = await prisma.card.findUnique({
        where: { id },
        include: {
            labels: { include: { label: true } },
            members: { include: { member: true } },
            checklistItems: { orderBy: { position: 'asc' } },
        },
    });
    if (!card) throw new AppError('Card not found', 404);
    return card;
};

export const updateCard = async (id: string, data: any) => {
    const card = await prisma.card.findUnique({ where: { id } });
    if (!card) throw new AppError('Card not found', 404);

    return await prisma.card.update({
        where: { id },
        data,
    });
};

export const moveCard = async (id: string, listId: string, position: number) => {
    const card = await prisma.card.findUnique({ where: { id } });
    if (!card) throw new AppError('Card not found', 404);

    return await prisma.card.update({
        where: { id },
        data: { listId, position },
    });
};

export const deleteCard = async (id: string) => {
    const card = await prisma.card.findUnique({ where: { id } });
    if (!card) throw new AppError('Card not found', 404);

    return await prisma.card.delete({ where: { id } });
};

// Labels
export const addLabel = async (cardId: string, labelId: string) => {
    return await prisma.cardLabel.create({
        data: { cardId, labelId },
    });
};

export const removeLabel = async (cardId: string, labelId: string) => {
    return await prisma.cardLabel.delete({
        where: { cardId_labelId: { cardId, labelId } },
    });
};

// Members
export const assignMember = async (cardId: string, memberId: string) => {
    return await prisma.cardMember.create({
        data: { cardId, memberId },
    });
};

export const unassignMember = async (cardId: string, memberId: string) => {
    return await prisma.cardMember.delete({
        where: { cardId_memberId: { cardId, memberId } },
    });
};

// Checklist
export const addChecklistItem = async (cardId: string, data: { text: string; position?: number }) => {
    let position = data.position;
    if (position === undefined) {
        const lastItem = await prisma.checklistItem.findFirst({
            where: { cardId },
            orderBy: { position: 'desc' },
        });
        position = (lastItem?.position ?? 0) + 1;
    }

    return await prisma.checklistItem.create({
        data: { cardId, text: data.text, position },
    });
};

export const updateChecklistItem = async (id: string, data: { text?: string; done?: boolean }) => {
    return await prisma.checklistItem.update({
        where: { id },
        data,
    });
};

export const deleteChecklistItem = async (id: string) => {
    return await prisma.checklistItem.delete({ where: { id } });
};

// Search & Filter
export const searchCards = async (q: string, boardId: string) => {
    return await prisma.card.findMany({
        where: {
            title: { contains: q, mode: 'insensitive' },
            list: { boardId },
        },
        include: {
            labels: { include: { label: true } },
            members: { include: { member: true } },
        },
    });
};

export const filterCards = async (query: { boardId: string; labelId?: string; memberId?: string; overdue?: boolean }) => {
    const { boardId, labelId, memberId, overdue } = query;

    const where: any = {
        list: { boardId },
    };

    if (labelId) {
        where.labels = { some: { labelId } };
    }

    if (memberId) {
        where.members = { some: { memberId } };
    }

    if (overdue) {
        where.dueDate = { lt: new Date() };
    }

    return await prisma.card.findMany({
        where,
        include: {
            labels: { include: { label: true } },
            members: { include: { member: true } },
        },
    });
};
