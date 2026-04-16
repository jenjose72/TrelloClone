import { prisma } from '../lib/prisma';

export const getAllLabels = async () => {
    return await prisma.label.findMany({
        orderBy: { name: 'asc' },
    });
};
