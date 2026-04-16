"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBoard = exports.updateBoard = exports.getBoardById = exports.createBoard = exports.getAllBoards = void 0;
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../lib/AppError");
const getAllBoards = async () => {
    return await prisma_1.prisma.board.findMany({
        orderBy: { createdAt: 'desc' },
    });
};
exports.getAllBoards = getAllBoards;
const createBoard = async (data) => {
    return await prisma_1.prisma.board.create({
        data,
    });
};
exports.createBoard = createBoard;
const getBoardById = async (id) => {
    const board = await prisma_1.prisma.board.findUnique({
        where: { id },
        include: {
            lists: {
                orderBy: { position: 'asc' },
                include: {
                    cards: {
                        where: { archived: false },
                        orderBy: { position: 'asc' },
                        include: {
                            labels: { include: { label: true } },
                            members: { include: { member: true } },
                        },
                    },
                },
            },
        },
    });
    if (!board) {
        throw new AppError_1.AppError('Board not found', 404);
    }
    return board;
};
exports.getBoardById = getBoardById;
const updateBoard = async (id, data) => {
    const board = await prisma_1.prisma.board.findUnique({ where: { id } });
    if (!board) {
        throw new AppError_1.AppError('Board not found', 404);
    }
    return await prisma_1.prisma.board.update({
        where: { id },
        data,
    });
};
exports.updateBoard = updateBoard;
const deleteBoard = async (id) => {
    const board = await prisma_1.prisma.board.findUnique({ where: { id } });
    if (!board) {
        throw new AppError_1.AppError('Board not found', 404);
    }
    return await prisma_1.prisma.board.delete({
        where: { id },
    });
};
exports.deleteBoard = deleteBoard;
//# sourceMappingURL=boards.service.js.map