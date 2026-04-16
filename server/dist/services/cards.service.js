"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterCards = exports.searchCards = exports.deleteChecklistItem = exports.updateChecklistItem = exports.addChecklistItem = exports.unassignMember = exports.assignMember = exports.removeLabel = exports.addLabel = exports.deleteCard = exports.moveCard = exports.updateCard = exports.getCardById = exports.createCard = void 0;
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../lib/AppError");
const createCard = async (data) => {
    const list = await prisma_1.prisma.list.findUnique({ where: { id: data.listId } });
    if (!list)
        throw new AppError_1.AppError('List not found', 404);
    let position = data.position;
    if (position === undefined) {
        const lastCard = await prisma_1.prisma.card.findFirst({
            where: { listId: data.listId },
            orderBy: { position: 'desc' },
        });
        position = (lastCard?.position ?? 0) + 1.0;
    }
    return await prisma_1.prisma.card.create({
        data: {
            listId: data.listId,
            title: data.title,
            description: data.description,
            position,
        },
    });
};
exports.createCard = createCard;
const getCardById = async (id) => {
    const card = await prisma_1.prisma.card.findUnique({
        where: { id },
        include: {
            labels: { include: { label: true } },
            members: { include: { member: true } },
            checklistItems: { orderBy: { position: 'asc' } },
        },
    });
    if (!card)
        throw new AppError_1.AppError('Card not found', 404);
    return card;
};
exports.getCardById = getCardById;
const updateCard = async (id, data) => {
    const card = await prisma_1.prisma.card.findUnique({ where: { id } });
    if (!card)
        throw new AppError_1.AppError('Card not found', 404);
    return await prisma_1.prisma.card.update({
        where: { id },
        data,
    });
};
exports.updateCard = updateCard;
const moveCard = async (id, listId, position) => {
    const card = await prisma_1.prisma.card.findUnique({ where: { id } });
    if (!card)
        throw new AppError_1.AppError('Card not found', 404);
    return await prisma_1.prisma.card.update({
        where: { id },
        data: { listId, position },
    });
};
exports.moveCard = moveCard;
const deleteCard = async (id) => {
    const card = await prisma_1.prisma.card.findUnique({ where: { id } });
    if (!card)
        throw new AppError_1.AppError('Card not found', 404);
    return await prisma_1.prisma.card.delete({ where: { id } });
};
exports.deleteCard = deleteCard;
// Labels
const addLabel = async (cardId, labelId) => {
    return await prisma_1.prisma.cardLabel.create({
        data: { cardId, labelId },
    });
};
exports.addLabel = addLabel;
const removeLabel = async (cardId, labelId) => {
    return await prisma_1.prisma.cardLabel.delete({
        where: { cardId_labelId: { cardId, labelId } },
    });
};
exports.removeLabel = removeLabel;
// Members
const assignMember = async (cardId, memberId) => {
    return await prisma_1.prisma.cardMember.create({
        data: { cardId, memberId },
    });
};
exports.assignMember = assignMember;
const unassignMember = async (cardId, memberId) => {
    return await prisma_1.prisma.cardMember.delete({
        where: { cardId_memberId: { cardId, memberId } },
    });
};
exports.unassignMember = unassignMember;
// Checklist
const addChecklistItem = async (cardId, data) => {
    let position = data.position;
    if (position === undefined) {
        const lastItem = await prisma_1.prisma.checklistItem.findFirst({
            where: { cardId },
            orderBy: { position: 'desc' },
        });
        position = (lastItem?.position ?? 0) + 1;
    }
    return await prisma_1.prisma.checklistItem.create({
        data: { cardId, text: data.text, position },
    });
};
exports.addChecklistItem = addChecklistItem;
const updateChecklistItem = async (id, data) => {
    return await prisma_1.prisma.checklistItem.update({
        where: { id },
        data,
    });
};
exports.updateChecklistItem = updateChecklistItem;
const deleteChecklistItem = async (id) => {
    return await prisma_1.prisma.checklistItem.delete({ where: { id } });
};
exports.deleteChecklistItem = deleteChecklistItem;
// Search & Filter
const searchCards = async (q, boardId) => {
    return await prisma_1.prisma.card.findMany({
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
exports.searchCards = searchCards;
const filterCards = async (query) => {
    const { boardId, labelId, memberId, overdue } = query;
    const where = {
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
    return await prisma_1.prisma.card.findMany({
        where,
        include: {
            labels: { include: { label: true } },
            members: { include: { member: true } },
        },
    });
};
exports.filterCards = filterCards;
//# sourceMappingURL=cards.service.js.map