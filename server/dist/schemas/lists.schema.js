"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listIdSchema = exports.updateListPositionSchema = exports.updateListSchema = exports.createListSchema = void 0;
const zod_1 = require("zod");
exports.createListSchema = zod_1.z.object({
    body: zod_1.z.object({
        boardId: zod_1.z.string().cuid(),
        title: zod_1.z.string().min(1, 'Title is required'),
        position: zod_1.z.number().optional(),
    }),
});
exports.updateListSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        title: zod_1.z.string().min(1).optional(),
    }),
});
exports.updateListPositionSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        position: zod_1.z.number(),
    }),
});
exports.listIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
});
//# sourceMappingURL=lists.schema.js.map