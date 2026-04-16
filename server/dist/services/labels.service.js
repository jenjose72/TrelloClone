"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllLabels = void 0;
const prisma_1 = require("../lib/prisma");
const getAllLabels = async () => {
    return await prisma_1.prisma.label.findMany({
        orderBy: { name: 'asc' },
    });
};
exports.getAllLabels = getAllLabels;
//# sourceMappingURL=labels.service.js.map