"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteList = exports.updateListPosition = exports.updateList = exports.createList = void 0;
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../lib/AppError");
const createList = async (data) => {
    const board = await prisma_1.prisma.board.findUnique({ where: { id: data.boardId } });
    if (!board) {
        throw new AppError_1.AppError('Board not found', 404);
    }
    // If position is not provided, find the max position and add 1
    let position = data.position;
    if (position === undefined) {
        const lastList = await prisma_1.prisma.list.findFirst({
            where: { boardId: data.boardId },
            orderBy: { position: 'desc' },
        });
        position = (lastList?.position ?? 0) + 1.0;
    }
    return await prisma_1.prisma.list.create({
        data: {
            boardId: data.boardId,
            title: data.title,
            position,
        },
    });
};
exports.createList = createList;
const updateList = async (id, data) => {
    const list = await prisma_1.prisma.list.findUnique({ where: { id } });
    if (!list) {
        throw new AppError_1.AppError('List not found', 404);
    }
    return await prisma_1.prisma.list.update({
        where: { id },
        data,
    });
};
exports.updateList = updateList;
const updateListPosition = async (id, position) => {
    const list = await prisma_1.prisma.list.findUnique({ where: { id } });
    if (!list) {
        throw new AppError_1.AppError('List not found', 404);
    }
    return await prisma_1.prisma.list.update({
        where: { id },
        data: { position },
    });
};
exports.updateListPosition = updateListPosition;
const deleteList = async (id) => {
    const list = await prisma_1.prisma.list.findUnique({ where: { id } });
    if (!list) {
        throw new AppError_1.AppError('List not found', 404);
    }
    return await prisma_1.prisma.list.delete({
        where: { id },
    });
};
exports.deleteList = deleteList;
//# sourceMappingURL=lists.service.js.map