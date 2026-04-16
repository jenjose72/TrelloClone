export declare const getAllBoards: () => Promise<{
    id: string;
    title: string;
    background: string;
    createdAt: Date;
    updatedAt: Date;
}[]>;
export declare const createBoard: (data: {
    title: string;
    background?: string;
}) => Promise<{
    id: string;
    title: string;
    background: string;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const getBoardById: (id: string) => Promise<{
    lists: ({
        cards: ({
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
        })[];
    } & {
        id: string;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
    })[];
} & {
    id: string;
    title: string;
    background: string;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const updateBoard: (id: string, data: {
    title?: string;
    background?: string;
}) => Promise<{
    id: string;
    title: string;
    background: string;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const deleteBoard: (id: string) => Promise<{
    id: string;
    title: string;
    background: string;
    createdAt: Date;
    updatedAt: Date;
}>;
