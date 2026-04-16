"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteChecklistItemSchema = exports.updateChecklistItemSchema = exports.addChecklistItemSchema = exports.unassignMemberSchema = exports.assignMemberSchema = exports.removeLabelSchema = exports.addLabelSchema = exports.cardIdSchema = exports.moveCardSchema = exports.updateCardSchema = exports.createCardSchema = void 0;
const zod_1 = require("zod");
exports.createCardSchema = zod_1.z.object({
    body: zod_1.z.object({
        listId: zod_1.z.string().cuid(),
        title: zod_1.z.string().min(1, 'Title is required'),
        description: zod_1.z.string().optional(),
        position: zod_1.z.number().optional(),
    }),
});
exports.updateCardSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        title: zod_1.z.string().min(1).optional(),
        description: zod_1.z.string().optional(),
        dueDate: zod_1.z.string().datetime().nullable().optional(),
        archived: zod_1.z.boolean().optional(),
    }),
});
exports.moveCardSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        listId: zod_1.z.string().cuid(),
        position: zod_1.z.number(),
    }),
});
exports.cardIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
});
exports.addLabelSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        labelId: zod_1.z.string().cuid(),
    }),
});
exports.removeLabelSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
        labelId: zod_1.z.string().cuid(),
    }),
});
exports.assignMemberSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        memberId: zod_1.z.string().cuid(),
    }),
});
exports.unassignMemberSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
        memberId: zod_1.z.string().cuid(),
    }),
});
exports.addChecklistItemSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        text: zod_1.z.string().min(1),
        position: zod_1.z.number().optional(),
    }),
});
exports.updateChecklistItemSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
        itemId: zod_1.z.string().cuid(),
    }),
    body: zod_1.z.object({
        text: zod_1.z.string().min(1).optional(),
        done: zod_1.z.boolean().optional(),
    }),
});
exports.deleteChecklistItemSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().cuid(),
        itemId: zod_1.z.string().cuid(),
    }),
});
//# sourceMappingURL=cards.schema.js.map