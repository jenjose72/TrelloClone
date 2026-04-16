"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllMembers = void 0;
const prisma_1 = require("../lib/prisma");
const getAllMembers = async () => {
    return await prisma_1.prisma.member.findMany({
        orderBy: { name: 'asc' },
    });
};
exports.getAllMembers = getAllMembers;
//# sourceMappingURL=members.service.js.map