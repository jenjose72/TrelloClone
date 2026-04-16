export declare const createList: (data: {
    boardId: string;
    title: string;
    position?: number;
}) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    boardId: string;
}>;
export declare const updateList: (id: string, data: {
    title?: string;
}) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    boardId: string;
}>;
export declare const updateListPosition: (id: string, position: number) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    boardId: string;
}>;
export declare const deleteList: (id: string) => Promise<{
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    position: number;
    boardId: string;
}>;
