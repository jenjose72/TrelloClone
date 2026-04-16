export declare const createCard: (data: {
    listId: string;
    title: string;
    description?: string;
    position?: number;
}) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    archived: boolean;
    description: string | null;
    dueDate: Date | null;
    listId: string;
}>;
export declare const getCardById: (id: string) => Promise<{
    labels: ({
        label: {
            name: string;
            id: string;
            color: string;
        };
    } & {
        cardId: string;
        labelId: string;
    })[];
    members: ({
        member: {
            name: string;
            id: string;
            email: string;
            avatarUrl: string | null;
        };
    } & {
        cardId: string;
        memberId: string;
    })[];
    checklistItems: {
        id: string;
        createdAt: Date;
        position: number;
        cardId: string;
        text: string;
        done: boolean;
    }[];
} & {
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    archived: boolean;
    description: string | null;
    dueDate: Date | null;
    listId: string;
}>;
export declare const updateCard: (id: string, data: any) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    archived: boolean;
    description: string | null;
    dueDate: Date | null;
    listId: string;
}>;
export declare const moveCard: (id: string, listId: string, position: number) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    archived: boolean;
    description: string | null;
    dueDate: Date | null;
    listId: string;
}>;
export declare const deleteCard: (id: string) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    archived: boolean;
    description: string | null;
    dueDate: Date | null;
    listId: string;
}>;
export declare const addLabel: (cardId: string, labelId: string) => Promise<{
    cardId: string;
    labelId: string;
}>;
export declare const removeLabel: (cardId: string, labelId: string) => Promise<{
    cardId: string;
    labelId: string;
}>;
export declare const assignMember: (cardId: string, memberId: string) => Promise<{
    cardId: string;
    memberId: string;
}>;
export declare const unassignMember: (cardId: string, memberId: string) => Promise<{
    cardId: string;
    memberId: string;
}>;
export declare const addChecklistItem: (cardId: string, data: {
    text: string;
    position?: number;
}) => Promise<{
    id: string;
    createdAt: Date;
    position: number;
    cardId: string;
    text: string;
    done: boolean;
}>;
export declare const updateChecklistItem: (id: string, data: {
    text?: string;
    done?: boolean;
}) => Promise<{
    id: string;
    createdAt: Date;
    position: number;
    cardId: string;
    text: string;
    done: boolean;
}>;
export declare const deleteChecklistItem: (id: string) => Promise<{
    id: string;
    createdAt: Date;
    position: number;
    cardId: string;
    text: string;
    done: boolean;
}>;
export declare const searchCards: (q: string, boardId: string) => Promise<({
    labels: ({
        label: {
            name: string;
            id: string;
            color: string;
        };
    } & {
        cardId: string;
        labelId: string;
    })[];
    members: ({
        member: {
            name: string;
            id: string;
            email: string;
            avatarUrl: string | null;
        };
    } & {
        cardId: string;
        memberId: string;
    })[];
} & {
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    archived: boolean;
    description: string | null;
    dueDate: Date | null;
    listId: string;
})[]>;
export declare const filterCards: (query: {
    boardId: string;
    labelId?: string;
    memberId?: string;
    overdue?: boolean;
}) => Promise<({
    labels: ({
        label: {
            name: string;
            id: string;
            color: string;
        };
    } & {
        cardId: string;
        labelId: string;
    })[];
    members: ({
        member: {
            name: string;
            id: string;
            email: string;
            avatarUrl: string | null;
        };
    } & {
        cardId: string;
        memberId: string;
    })[];
} & {
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    archived: boolean;
    description: string | null;
    dueDate: Date | null;
    listId: string;
})[]>;
