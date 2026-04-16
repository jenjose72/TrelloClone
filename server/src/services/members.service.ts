import { prisma } from '../lib/prisma';

export const getAllMembers = async () => {
    return await prisma.member.findMany({
        orderBy: { name: 'asc' },
    });
};
