"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.boardIdSchema = exports.updateBoardSchema = exports.createBoardSchema = void 0;
const zod_1 = require("zod");
exports.createBoardSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().min(1, 'Title is required'),
        background: zod_1.z.string().optional(),
    }),
});
exports.updateBoardSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        title: zod_1.z.string().min(1).optional(),
        background: zod_1.z.string().optional(),
    }),
});
exports.boardIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
});
//# sourceMappingURL=boards.schema.js.map