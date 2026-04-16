import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as listsApi from '../api/lists.api';

export const useCreateList = (boardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { title: string }) => listsApi.createList({ boardId, ...data }),
        onMutate: async (newList) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: ['board', boardId] });

            // Snapshot the previous value
            const previousBoard = queryClient.getQueryData<any>(['board', boardId]);

            // Optimistically update
            if (previousBoard) {
                queryClient.setQueryData(['board', boardId], {
                    ...previousBoard,
                    lists: [
                        ...previousBoard.lists,
                        {
                            id: 'temp-' + Date.now(),
                            title: newList.title,
                            position: previousBoard.lists.length + 1,
                            boardId,
                            cards: []
                        }
                    ]
                });
            }

            return { previousBoard };
        },
        onError: (err, newList, context) => {
            if (context?.previousBoard) {
                queryClient.setQueryData(['board', boardId], context.previousBoard);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

export const useUpdateList = (boardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: { title?: string; position?: number } }) => listsApi.updateList(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

export const useUpdateListPosition = (boardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, position }: { id: string; position: number }) =>
            listsApi.updateListPosition(id, position),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};

export const useDeleteList = (boardId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: listsApi.deleteList,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['board', boardId] });
        },
    });
};
